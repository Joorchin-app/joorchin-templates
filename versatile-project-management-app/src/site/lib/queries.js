import {listEntities} from "./records";
import {redirect} from "@/site/navigation";
import {todayISO} from "./dates";
export async function getWorkspace() {const row=(await listEntities("workspace"))[0]; return row ? {...row,terms:JSON.parse(row.terms)} : null;}
export async function requireWorkspace() {const w=await getWorkspace();if(!w)redirect("/welcome");return w;}
export const getMembers=()=>listEntities("member");
export async function getCurrentMember(members,ownerId) {return members.find(m=>m.id===ownerId) ?? members[0] ?? null;}
export async function getProjectSummaries() {const [projects,tasks,statuses]=await Promise.all([listEntities("project"),listEntities("task"),listEntities("status")]);return projects.map(p=>{const rows=tasks.filter(t=>t.projectId===p.id);const done=t=>statuses.find(s=>s.id===t.statusId)?.category==="done";return {...p,total:rows.length,done:rows.filter(done).length,overdue:rows.filter(t=>!done(t)&&t.dueDate&&t.dueDate<todayISO()).length,memberIds:[...new Set(rows.map(t=>t.assigneeId).filter(Boolean))]};});}
export async function getProjectData(id) {const [projects,statuses,labels,tasks,subtasks,comments]=await Promise.all([listEntities("project"),listEntities("status",{projectId:id}),listEntities("label",{projectId:id}),listEntities("task",{projectId:id}),listEntities("subtask"),listEntities("comment")]);const project=projects.find(p=>p.id===id);return project?{project,statuses:statuses.sort((a,b)=>a.position-b.position),labels,tasks:tasks.map(t=>({...t,labelIds:JSON.parse(t.labelIds||"[]"),subtasks:subtasks.filter(s=>s.taskId===t.id),commentCount:comments.filter(c=>c.taskId===t.id).length}))}:null;}
export async function getCrossTasks() {const [tasks,projects,statuses]=await Promise.all([listEntities("task"),listEntities("project"),listEntities("status")]);return tasks.map(t=>{const p=projects.find(p=>p.id===t.projectId),s=statuses.find(s=>s.id===t.statusId);return {...t,projectName:p?.name,projectIcon:p?.icon,projectColor:p?.color,projectStatus:p?.status,statusName:s?.name,statusColor:s?.color,category:s?.category};});}
export async function getRecentActivity(limit=12,projectId) {const rows=await listEntities("activity",projectId?{projectId}:{});return rows.sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt))).slice(0,limit);}
export const getTaskComments=taskId=>listEntities("comment",{taskId});
export const getTaskActivity=taskId=>listEntities("activity",{taskId});
export async function getMemberStats() {const [members,tasks]=await Promise.all([getMembers(),getCrossTasks()]);return Object.fromEntries(members.map(m=>{const rows=tasks.filter(t=>t.assigneeId===m.id);return [m.id,{open:rows.filter(t=>t.category!=="done").length,done:rows.filter(t=>t.category==="done").length,overdue:rows.filter(t=>t.category!=="done"&&t.dueDate&&t.dueDate<todayISO()).length}];}));}
export async function searchEverything(q) {const [projects,tasks]=await Promise.all([getProjectSummaries(),getCrossTasks()]);const match=x=>String(x.name??x.title).toLowerCase().includes(q.toLowerCase());return {projects:projects.filter(match),tasks:tasks.filter(match)};}

