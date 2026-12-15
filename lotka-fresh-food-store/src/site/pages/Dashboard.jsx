import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowUpLeft, Check, ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";
import { useEntityList, useEntityMutation } from "@/api/hooks";
import { getAuthHeaders } from "@/api/auth";
import { SITE_ADMIN_LOGIN_PATH } from "@/api/plugins/auth";
import { SeoHead } from "@/seo/SeoHead";
import PageHeader from "@/site/components/PageHeader";
import { useSiteLanguage } from "@/site/lib/i18n";
import { asRows, safeInternalPath } from "@/site/lib/commerce";

const EMPTY_CONTENT = {
  key: "",
  kind: "section",
  sortOrder: 10,
  published: false,
  eyebrowEn: "",
  eyebrowFa: "",
  titleEn: "",
  titleFa: "",
  bodyEn: "",
  bodyFa: "",
  image: "",
  imageAltEn: "",
  imageAltFa: "",
  actionLabelEn: "",
  actionLabelFa: "",
  actionHref: "",
};
const EMPTY_TRANSLATION = { productId: "", titleEn: "", titleFa: "", descriptionEn: "", descriptionFa: "", published: false };

function isUnauthorized(error) {
  return Number(error?.status) === 401 || /\b401\b|sign in|unauthori[sz]ed/i.test(String(error?.message || ""));
}
function isForbidden(error) {
  return Number(error?.status) === 403 || /\b403\b|forbidden|permission/i.test(String(error?.message || ""));
}

export default function DashboardPage() {
  const { locale, t, dir } = useSiteLanguage();
  const signedIn = Boolean(getAuthHeaders().Authorization);
  const contentQuery = useEntityList("site_content", { sort: "sortOrder", limit: 100 }, { enabled: signedIn });
  const translationsQuery = useEntityList("product_copy", { limit: 100 }, { enabled: signedIn });
  const contentMutation = useEntityMutation("site_content");
  const translationMutation = useEntityMutation("product_copy");
  const contentRows = asRows(contentQuery.data);
  const translationRows = asRows(translationsQuery.data);
  const [contentDraft, setContentDraft] = useState(EMPTY_CONTENT);
  const [editingContentId, setEditingContentId] = useState("");
  const [translationDraft, setTranslationDraft] = useState(EMPTY_TRANSLATION);
  const [editingTranslationId, setEditingTranslationId] = useState("");
  const [contentMessage, setContentMessage] = useState("");
  const [translationMessage, setTranslationMessage] = useState("");
  const [contentError, setContentError] = useState("");
  const [translationError, setTranslationError] = useState("");

  if (!signedIn) return <Navigate to={SITE_ADMIN_LOGIN_PATH} replace />;
  if (isUnauthorized(contentQuery.error) || isUnauthorized(translationsQuery.error)) return <Navigate to={SITE_ADMIN_LOGIN_PATH} replace />;
  const denied = isForbidden(contentQuery.error) || isForbidden(translationsQuery.error);

  async function refreshBoth() {
    await Promise.all([contentQuery.refetch(), translationsQuery.refetch()]);
  }

  async function saveContent(event) {
    event.preventDefault();
    setContentError("");
    setContentMessage("");
    const payload = {
      ...contentDraft,
      key: contentDraft.key.trim(),
      sortOrder: Number(contentDraft.sortOrder) || 0,
      actionHref: contentDraft.actionHref ? safeInternalPath(contentDraft.actionHref, "") : "",
      published: Boolean(contentDraft.published),
    };
    try {
      if (editingContentId) await contentMutation.mutateAsync({ action: "update", id: editingContentId, data: payload });
      else await contentMutation.mutateAsync({ action: "create", data: payload });
      setContentDraft(EMPTY_CONTENT);
      setEditingContentId("");
      setContentMessage(t("dashboard.saveSuccess"));
      await refreshBoth();
    } catch (error) {
      setContentError(error instanceof Error ? error.message : t("dashboard.saveError"));
    }
  }

  async function saveTranslation(event) {
    event.preventDefault();
    setTranslationError("");
    setTranslationMessage("");
    const payload = { ...translationDraft, productId: translationDraft.productId.trim(), published: Boolean(translationDraft.published) };
    try {
      if (editingTranslationId) await translationMutation.mutateAsync({ action: "update", id: editingTranslationId, data: payload });
      else await translationMutation.mutateAsync({ action: "create", data: payload });
      setTranslationDraft(EMPTY_TRANSLATION);
      setEditingTranslationId("");
      setTranslationMessage(t("dashboard.saveSuccess"));
      await refreshBoth();
    } catch (error) {
      setTranslationError(error instanceof Error ? error.message : t("dashboard.saveError"));
    }
  }

  async function deleteRecord(mutation, id, model, setError, setMessage) {
    if (!window.confirm(t("dashboard.confirmDelete"))) return;
    setError("");
    setMessage("");
    try {
      await mutation.mutateAsync({ action: "delete", id });
      setMessage(t("dashboard.deleteSuccess"));
      await refreshBoth();
    } catch (error) {
      setError(error instanceof Error ? error.message : t("dashboard.saveError"));
    }
  }

  function startContentEdit(row) {
    setEditingContentId(String(row._id));
    setContentDraft({ ...EMPTY_CONTENT, ...row, published: Boolean(row.published) });
    setContentMessage("");
    setContentError("");
  }
  function startTranslationEdit(row) {
    setEditingTranslationId(String(row._id));
    setTranslationDraft({ ...EMPTY_TRANSLATION, ...row, published: Boolean(row.published) });
    setTranslationMessage("");
    setTranslationError("");
  }

  return (
    <main dir={dir}>
      <SeoHead title={locale === "fa" ? "مدیریت محتوای لوتکا" : "Lotka content dashboard"} description={locale === "fa" ? "مدیریت محتوای دوزبانهٔ لوتکا با مجوز کارکنان جورچین." : "Manage Lotka’s bilingual editorial content with Joorchin staff authorization."} />
      <PageHeader eyebrow={t("dashboard.eyebrow")} title={t("dashboard.title")} body={t("dashboard.lead")} />
      <section className="site-shell page-content dashboard-page-content">
        {denied ? <div className="dashboard-denied"><h2>{t("dashboard.permissionDenied")}</h2><Link className="button button-outline" to={SITE_ADMIN_LOGIN_PATH}>{t("dashboard.login")}<ArrowLeft size={16} /></Link></div> : null}
        {!denied && (contentQuery.isLoading || translationsQuery.isLoading) ? <p className="muted-note">{t("common.loading")}</p> : null}
        {!denied && (contentQuery.error || translationsQuery.error) && !isUnauthorized(contentQuery.error) && !isUnauthorized(translationsQuery.error) ? <div className="inline-alert" role="alert"><p>{t("dashboard.loadError")}</p><p>{contentQuery.error?.message || translationsQuery.error?.message}</p><button className="button button-outline" type="button" onClick={refreshBoth}>{t("dashboard.retry")}</button></div> : null}
        {!denied && !contentQuery.error && !translationsQuery.error ? (
          <>
            <div className="dashboard-admin-link"><div><p className="section-kicker">JOORCHIN · STORE ADMIN</p><p>{t("setup.manageInJoorchin")}</p></div><a className="button button-outline" href={SITE_ADMIN_LOGIN_PATH}>{t("dashboard.openShopAdmin")}<ExternalLink size={15} /></a></div>
            <section className="dashboard-section">
              <div className="dashboard-section-heading"><div><p className="section-kicker">01 · EDITORIAL</p><h2>{t("dashboard.content")}</h2><p>{t("dashboard.contentHelp")}</p></div><span className="dashboard-count">{contentRows.length}</span></div>
              <form className="dashboard-form" onSubmit={saveContent}>
                <div className="dashboard-form-top"><h3>{editingContentId ? t("dashboard.edit") : t("dashboard.newContent")}</h3>{editingContentId ? <button className="text-link" type="button" onClick={() => { setContentDraft(EMPTY_CONTENT); setEditingContentId(""); }}>{t("dashboard.cancelEdit")}</button> : null}</div>
                <div className="form-grid-two">
                  <label className="field"><span>{t("dashboard.contentKey")} <b>*</b></span><input required maxLength={120} value={contentDraft.key} onChange={(event) => setContentDraft((current) => ({ ...current, key: event.target.value }))} /></label>
                  <label className="field"><span>{t("dashboard.kind")}</span><select value={contentDraft.kind} onChange={(event) => setContentDraft((current) => ({ ...current, kind: event.target.value }))}><option value="hero">{t("dashboard.hero")}</option><option value="section">{t("dashboard.section")}</option><option value="faq">{t("dashboard.faq")}</option><option value="gallery">{t("dashboard.gallery")}</option></select></label>
                  <label className="field"><span>{t("dashboard.eyebrowEn")}</span><input maxLength={180} value={contentDraft.eyebrowEn || ""} onChange={(event) => setContentDraft((current) => ({ ...current, eyebrowEn: event.target.value }))} /></label>
                  <label className="field"><span>{t("dashboard.eyebrowFa")}</span><input maxLength={180} value={contentDraft.eyebrowFa || ""} onChange={(event) => setContentDraft((current) => ({ ...current, eyebrowFa: event.target.value }))} /></label>
                  <label className="field"><span>{t("dashboard.titleEn")}</span><input maxLength={240} value={contentDraft.titleEn || ""} onChange={(event) => setContentDraft((current) => ({ ...current, titleEn: event.target.value }))} /></label>
                  <label className="field"><span>{t("dashboard.titleFa")}</span><input maxLength={240} value={contentDraft.titleFa || ""} onChange={(event) => setContentDraft((current) => ({ ...current, titleFa: event.target.value }))} /></label>
                  <label className="field form-grid-wide"><span>{t("dashboard.bodyEn")}</span><textarea rows={3} maxLength={5000} value={contentDraft.bodyEn || ""} onChange={(event) => setContentDraft((current) => ({ ...current, bodyEn: event.target.value }))} /></label>
                  <label className="field form-grid-wide"><span>{t("dashboard.bodyFa")}</span><textarea rows={3} maxLength={5000} value={contentDraft.bodyFa || ""} onChange={(event) => setContentDraft((current) => ({ ...current, bodyFa: event.target.value }))} /></label>
                  <label className="field form-grid-wide"><span>{t("dashboard.image")}</span><input maxLength={1000} value={contentDraft.image || ""} onChange={(event) => setContentDraft((current) => ({ ...current, image: event.target.value }))} /><small>{t("dashboard.imageHelp")}</small></label>
                  <label className="field"><span>{t("dashboard.altEn")}</span><input maxLength={300} value={contentDraft.imageAltEn || ""} onChange={(event) => setContentDraft((current) => ({ ...current, imageAltEn: event.target.value }))} /></label>
                  <label className="field"><span>{t("dashboard.altFa")}</span><input maxLength={300} value={contentDraft.imageAltFa || ""} onChange={(event) => setContentDraft((current) => ({ ...current, imageAltFa: event.target.value }))} /></label>
                  <label className="field"><span>{t("dashboard.actionLabelEn")}</span><input maxLength={100} value={contentDraft.actionLabelEn || ""} onChange={(event) => setContentDraft((current) => ({ ...current, actionLabelEn: event.target.value }))} /></label>
                  <label className="field"><span>{t("dashboard.actionLabelFa")}</span><input maxLength={100} value={contentDraft.actionLabelFa || ""} onChange={(event) => setContentDraft((current) => ({ ...current, actionLabelFa: event.target.value }))} /></label>
                  <label className="field"><span>{t("dashboard.actionHref")}</span><input maxLength={300} value={contentDraft.actionHref || ""} onChange={(event) => setContentDraft((current) => ({ ...current, actionHref: event.target.value }))} /></label>
                  <label className="field"><span>{t("dashboard.sortOrder")}</span><input type="number" step="1" value={contentDraft.sortOrder ?? 0} onChange={(event) => setContentDraft((current) => ({ ...current, sortOrder: event.target.value }))} /></label>
                </div>
                <div className="dashboard-form-actions"><label className="published-toggle"><input type="checkbox" checked={Boolean(contentDraft.published)} onChange={(event) => setContentDraft((current) => ({ ...current, published: event.target.checked }))} /><span>{t("dashboard.published")}</span></label><button className="button button-fire" disabled={contentMutation.isPending} type="submit">{contentMutation.isPending ? t("common.saving") : editingContentId ? t("dashboard.saveItem") : t("dashboard.createItem")}<Check size={16} /></button></div>
                {contentError ? <p className="form-message form-message-error" role="alert">{contentError}</p> : null}{contentMessage ? <p className="form-message form-message-success" role="status">{contentMessage}</p> : null}
              </form>
              <div className="dashboard-record-list">{contentRows.length ? contentRows.map((row) => <article className="dashboard-record" key={row._id}><div className="dashboard-record-main"><span className={row.published ? "published-badge" : "draft-badge"}>{row.published ? t("dashboard.published") : t("dashboard.unpublish")}</span><strong>{row.titleEn || row.titleFa || row.key}</strong><small>{row.key} · {row.kind} · {Number(row.sortOrder) || 0}</small></div><div className="dashboard-record-actions"><button type="button" className="icon-button" aria-label={t("dashboard.edit")} onClick={() => startContentEdit(row)}><Pencil size={15} /></button><button type="button" className="icon-button remove-line" aria-label={t("dashboard.delete")} onClick={() => deleteRecord(contentMutation, String(row._id), "site_content", setContentError, setContentMessage)}><Trash2 size={15} /></button></div></article>) : <p className="editorial-empty">{t("dashboard.empty")}</p>}</div>
            </section>

            <section className="dashboard-section">
              <div className="dashboard-section-heading"><div><p className="section-kicker">02 · PRODUCT COPY</p><h2>{t("dashboard.translations")}</h2><p>{t("dashboard.translationsHelp")}</p></div><span className="dashboard-count">{translationRows.length}</span></div>
              <form className="dashboard-form" onSubmit={saveTranslation}>
                <div className="dashboard-form-top"><h3>{editingTranslationId ? t("dashboard.edit") : t("dashboard.newTranslation")}</h3>{editingTranslationId ? <button className="text-link" type="button" onClick={() => { setTranslationDraft(EMPTY_TRANSLATION); setEditingTranslationId(""); }}>{t("dashboard.cancelEdit")}</button> : null}</div>
                <div className="form-grid-two">
                  <label className="field form-grid-wide"><span>{t("dashboard.productId")} <b>*</b></span><input required maxLength={64} value={translationDraft.productId} onChange={(event) => setTranslationDraft((current) => ({ ...current, productId: event.target.value }))} /></label>
                  <label className="field"><span>{t("dashboard.titleEn")}</span><input maxLength={300} value={translationDraft.titleEn || ""} onChange={(event) => setTranslationDraft((current) => ({ ...current, titleEn: event.target.value }))} /></label>
                  <label className="field"><span>{t("dashboard.titleFa")}</span><input maxLength={300} value={translationDraft.titleFa || ""} onChange={(event) => setTranslationDraft((current) => ({ ...current, titleFa: event.target.value }))} /></label>
                  <label className="field"><span>{t("dashboard.descriptionEn")}</span><textarea rows={4} maxLength={5000} value={translationDraft.descriptionEn || ""} onChange={(event) => setTranslationDraft((current) => ({ ...current, descriptionEn: event.target.value }))} /></label>
                  <label className="field"><span>{t("dashboard.descriptionFa")}</span><textarea rows={4} maxLength={5000} value={translationDraft.descriptionFa || ""} onChange={(event) => setTranslationDraft((current) => ({ ...current, descriptionFa: event.target.value }))} /></label>
                </div>
                <div className="dashboard-form-actions"><label className="published-toggle"><input type="checkbox" checked={Boolean(translationDraft.published)} onChange={(event) => setTranslationDraft((current) => ({ ...current, published: event.target.checked }))} /><span>{t("dashboard.published")}</span></label><button className="button button-fire" disabled={translationMutation.isPending} type="submit">{translationMutation.isPending ? t("common.saving") : editingTranslationId ? t("dashboard.saveItem") : t("dashboard.createItem")}<Check size={16} /></button></div>
                {translationError ? <p className="form-message form-message-error" role="alert">{translationError}</p> : null}{translationMessage ? <p className="form-message form-message-success" role="status">{translationMessage}</p> : null}
              </form>
              <div className="dashboard-record-list">{translationRows.length ? translationRows.map((row) => <article className="dashboard-record" key={row._id}><div className="dashboard-record-main"><span className={row.published ? "published-badge" : "draft-badge"}>{row.published ? t("dashboard.published") : t("dashboard.unpublish")}</span><strong>{row.titleEn || row.titleFa || row.productId}</strong><small>{t("dashboard.productId")}: {row.productId}</small></div><div className="dashboard-record-actions"><button type="button" className="icon-button" aria-label={t("dashboard.edit")} onClick={() => startTranslationEdit(row)}><Pencil size={15} /></button><button type="button" className="icon-button remove-line" aria-label={t("dashboard.delete")} onClick={() => deleteRecord(translationMutation, String(row._id), "product_copy", setTranslationError, setTranslationMessage)}><Trash2 size={15} /></button></div></article>) : <p className="editorial-empty">{t("dashboard.empty")}</p>}</div>
            </section>
          </>
        ) : null}
      </section>
    </main>
  );
}
