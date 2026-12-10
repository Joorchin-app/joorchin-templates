import {listEntities,getEntity,createEntity,updateEntity,deleteEntity,refresh} from "./lib/records";
import {getWorkspace,getTaskComments,getTaskActivity,searchEverything} from "./lib/queries";
import {getIndustry,getTemplate} from "./lib/templates";
const commit=async promise=>{const result=await promise;refresh();return result;};
export async function completeOnboarding(input) {try {if(input.sample)throw new Error("Sample team/task seeding is not enabled. Turn off sample data to create an empty workspace.");const existing=await getWorkspace();if(existing)return {path:"/"};const industry=getIndustry(input.industry);const owner=await createEntity("member",{name:input.memberName,title:"Workspace owner",color:"indigo"});await createEntity("workspace",{name:input.workspaceName,industry:industry.key,terms:JSON.stringify(industry.terms),ownerId:owner.id});refresh();return {path:"/"};}catch(e){return {error:e.message};}}
export async function updateWorkspace(input) {const w=await getWorkspace();if(!w)throw new Error("Workspace not found");return commit(updateEntity("workspace",w.id,{...input,terms:JSON.stringify(input.terms)}));}
export async function resetWorkspace() {return {error:"Whole-workspace reset requires an atomic server operation and is unavailable in this client-only template."};}
export async function createProject(input) {try {if(input.withTasks)throw new Error("Sample task seeding is not enabled. Turn off sample tasks to create the project workflow.");if(!input.name?.trim())throw new Error("Give the project a name.");const tpl=getTemplate(input.templateKey);const row=await createEntity("project",{name:input.name,description:input.description??"",template:tpl.key,icon:input.icon??tpl.icon,color:input.color??tpl.color,status:"active",dueDate:input.dueDate??""});for(let position=0;position<tpl.statuses.length;position++)await createEntity("status",{projectId:row.id,...tpl.statuses[position],position});for(const label of tpl.labels)await createEntity("label",{projectId:row.id,...label});refresh();return {id:row.id};}catch(e){return {error:e.message};}}
export const updateProject=(id,patch)=>commit(updateEntity("project",id,patch));
export async function deleteProject() {throw new Error("Project cascade deletion requires server-side transactional support. Archive the project instead.");}
export const addStatus=(projectId,name,color,category)=>commit(createEntity("status",{projectId,name,color,category,position:Date.now()}));
export const updateStatus=(id,patch)=>commit(updateEntity("status",id,patch));
export async function deleteStatus(id) {if((await listEntities("task",{statusId:id})).length)throw new Error("Move tasks out of this column first.");return commit(deleteEntity("status",id));}
export async function reorderStatuses(ids) {for(let position=0;position<ids.length;position++)await updateEntity("status",ids[position],{position});refresh();}
export const addLabel=(projectId,name,color)=>commit(createEntity("label",{projectId,name,color}));
export const updateLabel=(id,patch)=>commit(updateEntity("label",id,patch));
export async function deleteLabel() {throw new Error("Label cleanup across tasks requires a server operation; rename the label instead.");}
export async function createTask(projectId,statusId,title,opts={}) {if(!title.trim())return null;const status=await getEntity("status",statusId);if(status.projectId!==projectId)throw new Error("Invalid project column");const row=await commit(createEntity("task",{projectId,statusId,title,...opts,position:Date.now(),labelIds:"[]",completedAt:status.category==="done"?new Date().toISOString():""}));return row.id;}
export async function updateTask(id,patch) {const data={...patch};if(data.labelIds)data.labelIds=JSON.stringify(data.labelIds);if(data.statusId){const task=await getEntity("task",id),status=await getEntity("status",data.statusId);if(status.projectId!==task.projectId)throw new Error("Invalid project column");data.completedAt=status.category==="done"?new Date().toISOString():"";}return commit(updateEntity("task",id,data));}
export async function moveTask(id,statusId,ids) {await updateTask(id,{statusId});for(let position=0;position<ids.length;position++)await updateEntity("task",ids[position],{position});refresh();}
export async function toggleTaskDone(id) {const task=await getEntity("task",id),statuses=await listEntities("status",{projectId:task.projectId}),current=statuses.find(s=>s.id===task.statusId),next=statuses.find(s=>current?.category==="done"?s.category!=="done":s.category==="done");if(next)await updateTask(id,{statusId:next.id});}
export async function deleteTask() {throw new Error("Task cascade deletion requires a server operation; move it to a cancelled column instead.");}
export const addSubtask=(taskId,title)=>commit(createEntity("subtask",{taskId,title,done:false,position:Date.now()}));
export const setSubtaskDone=(id,done)=>commit(updateEntity("subtask",id,{done}));
export const deleteSubtask=id=>commit(deleteEntity("subtask",id));
export async function loadTaskExtras(id) {const [comments,activity]=await Promise.all([getTaskComments(id),getTaskActivity(id)]);return {comments,activity};}
export async function addComment(taskId,body) {await commit(createEntity("comment",{taskId,body}));return getTaskComments(taskId);}
export async function deleteComment(id,taskId) {await commit(deleteEntity("comment",id));return getTaskComments(taskId);}
export const createMember=input=>commit(createEntity("member",input));
export const updateMember=(id,input)=>commit(updateEntity("member",id,input));
export async function deleteMember() {throw new Error("Member removal needs server-side reassignment checks. This template does not grant account authority to member cards.");}
export async function switchMember() {throw new Error("Member cards do not switch authenticated identity. Sign in through Joorchin auth.");}
export const searchAll=searchEverything;

