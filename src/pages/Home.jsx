import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import SeoHead from "@/seo/SeoHead";
import { useSite } from "@/components/site/locale";
import { scrollToId } from "@/components/site/nav";
import { Hero, SelectedWork, About, Services, Testimonials, Contact } from "@/components/site/sections";

/** Home — hero, selected work, about, services, testimonials and the contact form. */
export default function Home() {
  const { c } = useSite();
  const location = useLocation();
  const navigate = useNavigate();

  // Honour a section request made from another route (header/footer navigation, case-study CTAs).
  useEffect(() => {
    const id = location.state?.scrollTo;
    if (!id) return;
    scrollToId(id, "instant");
    navigate(".", { replace: true, state: null });
    // run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const title = `${c.meta.name} — ${c.meta.role}, ${c.meta.locationShort}`;

  return (
    <>
      <SeoHead title={title} description={c.hero.intro} />
      <Hero />
      <SelectedWork />
      <About />
      <Services />
      <Testimonials />
      <Contact />
    </>
  );
}
