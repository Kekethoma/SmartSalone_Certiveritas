module.exports=[18622,(e,t,a)=>{t.exports=e.x("next/dist/compiled/next-server/app-page-turbo.runtime.prod.js",()=>require("next/dist/compiled/next-server/app-page-turbo.runtime.prod.js"))},56704,(e,t,a)=>{t.exports=e.x("next/dist/server/app-render/work-async-storage.external.js",()=>require("next/dist/server/app-render/work-async-storage.external.js"))},32319,(e,t,a)=>{t.exports=e.x("next/dist/server/app-render/work-unit-async-storage.external.js",()=>require("next/dist/server/app-render/work-unit-async-storage.external.js"))},24725,(e,t,a)=>{t.exports=e.x("next/dist/server/app-render/after-task-async-storage.external.js",()=>require("next/dist/server/app-render/after-task-async-storage.external.js"))},70406,(e,t,a)=>{t.exports=e.x("next/dist/compiled/@opentelemetry/api",()=>require("next/dist/compiled/@opentelemetry/api"))},93695,(e,t,a)=>{t.exports=e.x("next/dist/shared/lib/no-fallback-error.external.js",()=>require("next/dist/shared/lib/no-fallback-error.external.js"))},31859,e=>{"use strict";e.i(43181);var t=e.i(69803),a=e.i(35807);async function r(e,r,n,o,i){try{let s=await (0,a.cookies)(),l=(0,t.createServerClient)("https://oswavocbtqknixenwnqz.supabase.co","eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9zd2F2b2NidHFrbml4ZW53bnF6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQzNzQzNjIsImV4cCI6MjA3OTk1MDM2Mn0.0pLlTYxm7FoERvBgK6wbiQhhHWIRU-PvL83s6PCIDuM",{cookies:{getAll:()=>s.getAll(),setAll:()=>{}}});await l.from("audit_logs").insert({user_id:e,action:r,target_type:n,target_id:o,details:i||null})}catch(e){console.error("[v0] Audit log error:",e)}}e.s(["logAction",()=>r])},2115,e=>{"use strict";async function t({to:e,type:t,data:a}){console.log(`[v0] 📧 Email Notification`),console.log(`To: ${e}`),console.log(`Type: ${t}`);let r="",n="";switch(t){case"welcome":r="Welcome to SmartSalone!",n=`Hi ${a.name},

Welcome to SmartSalone! Your account as a ${a.role} has been successfully created.

You can now access your dashboard and start using the platform.

Best regards,
SmartSalone Team`;break;case"university_pending":r="University Registration Pending Approval",n=`Hi ${a.name},

Your university "${a.universityName}" has been registered and is pending admin approval.

You will receive a notification once your university is approved.

Best regards,
SmartSalone Team`;break;case"university_approved":r="University Registration Approved!",n=`Hi ${a.name},

Great news! Your university "${a.universityName}" has been approved.

You can now start issuing blockchain-verified certificates to students.

Best regards,
SmartSalone Team`;break;case"certificate_uploaded":r="Certificate Uploaded Successfully",n=`Hi ${a.studentName},

Your certificate for ${a.degree} in ${a.fieldOfStudy} has been uploaded to SmartSalone.

Blockchain Hash: ${a.blockchainHash}

Your certificate is now pending verification by our admin team.

Best regards,
SmartSalone Team`;break;case"certificate_verified":r="Certificate Verified! 🎓",n=`Hi ${a.studentName},

Congratulations! Your certificate has been verified and is now blockchain-certified.

Degree: ${a.degree}
Field: ${a.fieldOfStudy}
Blockchain Hash: ${a.blockchainHash}

You can now share your verified credentials with employers.

Best regards,
SmartSalone Team`;break;case"job_match":r=`New Job Match: ${a.jobTitle}`,n=`Hi ${a.graduateName},

We found a job that matches your qualifications!

Job Title: ${a.jobTitle}
Company: ${a.company}
Match Score: ${a.matchScore}%
Location: ${a.location}

Log in to your dashboard to view details and apply.

Best regards,
SmartSalone Team`;break;case"application_received":r=`New Application: ${a.jobTitle}`,n=`Hi,

You have received a new application for ${a.jobTitle}.

Candidate: ${a.candidateName}
Match Score: ${a.matchScore}%

Log in to your dashboard to review the candidate's verified credentials.

Best regards,
SmartSalone Team`;break;default:r="Notification from SmartSalone",n="You have a new notification."}return console.log(`Subject: ${r}`),console.log(`Body:
${n}`),console.log("---"),!0}e.s(["sendEmail",()=>t])},89897,e=>{"use strict";var t=e.i(77179),a=e.i(72559),r=e.i(19526),n=e.i(67362),o=e.i(87568),i=e.i(15121),s=e.i(3868),l=e.i(93892),c=e.i(9779),d=e.i(61042),u=e.i(23574),p=e.i(88429),h=e.i(24660),m=e.i(50021),v=e.i(28871),g=e.i(53070),f=e.i(93695);e.i(71170);var w=e.i(50303),x=e.i(51007),b=e.i(2115),y=e.i(31859);async function R(e){try{let{type:t,user:a,record:r}=await e.json();if("INSERT"===t&&r)return await (0,b.sendEmail)({to:r.email,type:"welcome",data:{name:r.full_name||"User",role:r.role||"user"}}),await (0,y.logAction)(r.id,"user_signup","user",r.id,{email:r.email,role:r.role}),x.NextResponse.json({success:!0});return x.NextResponse.json({success:!0,message:"No action taken"})}catch(e){return console.error("[v0] Webhook error:",e),x.NextResponse.json({error:e.message},{status:500})}}e.s(["POST",()=>R],73730);var S=e.i(73730);let C=new t.AppRouteRouteModule({definition:{kind:a.RouteKind.APP_ROUTE,page:"/api/webhooks/auth/route",pathname:"/api/webhooks/auth",filename:"route",bundlePath:""},distDir:".next",relativeProjectDir:"",resolvedPagePath:"[project]/Desktop/CertiChain/app/api/webhooks/auth/route.ts",nextConfigOutput:"",userland:S}),{workAsyncStorage:E,workUnitAsyncStorage:k,serverHooks:N}=C;function T(){return(0,r.patchFetch)({workAsyncStorage:E,workUnitAsyncStorage:k})}async function A(e,t,r){C.isDev&&(0,n.addRequestMeta)(e,"devRequestTimingInternalsEnd",process.hrtime.bigint());let x="/api/webhooks/auth/route";x=x.replace(/\/index$/,"")||"/";let b=await C.prepare(e,t,{srcPage:x,multiZoneDraftMode:!1});if(!b)return t.statusCode=400,t.end("Bad Request"),null==r.waitUntil||r.waitUntil.call(r,Promise.resolve()),null;let{buildId:y,params:R,nextConfig:S,parsedUrl:E,isDraftMode:k,prerenderManifest:N,routerServerContext:T,isOnDemandRevalidate:A,revalidateOnlyGenerated:$,resolvedPathname:I,clientReferenceManifest:j,serverActionsManifest:_}=b,H=(0,l.normalizeAppPath)(x),O=!!(N.dynamicRoutes[H]||N.routes[I]),P=async()=>((null==T?void 0:T.render404)?await T.render404(e,t,E,!1):t.end("This page could not be found"),null);if(O&&!k){let e=!!N.routes[I],t=N.dynamicRoutes[H];if(t&&!1===t.fallback&&!e){if(S.experimental.adapterPath)return await P();throw new f.NoFallbackError}}let M=null;!O||C.isDev||k||(M="/index"===(M=I)?"/":M);let q=!0===C.isDev||!O,U=O&&!q;_&&j&&(0,i.setReferenceManifestsSingleton)({page:x,clientReferenceManifest:j,serverActionsManifest:_,serverModuleMap:(0,s.createServerModuleMap)({serverActionsManifest:_})});let B=e.method||"GET",D=(0,o.getTracer)(),F=D.getActiveScopeSpan(),Y={params:R,prerenderManifest:N,renderOpts:{experimental:{authInterrupts:!!S.experimental.authInterrupts},cacheComponents:!!S.cacheComponents,supportsDynamicResponse:q,incrementalCache:(0,n.getRequestMeta)(e,"incrementalCache"),cacheLifeProfiles:S.cacheLife,waitUntil:r.waitUntil,onClose:e=>{t.on("close",e)},onAfterTaskError:void 0,onInstrumentationRequestError:(t,a,r)=>C.onRequestError(e,t,r,T)},sharedContext:{buildId:y}},L=new c.NodeNextRequest(e),z=new c.NodeNextResponse(t),J=d.NextRequestAdapter.fromNodeNextRequest(L,(0,d.signalFromNodeResponse)(t));try{let i=async e=>C.handle(J,Y).finally(()=>{if(!e)return;e.setAttributes({"http.status_code":t.statusCode,"next.rsc":!1});let a=D.getRootSpanAttributes();if(!a)return;if(a.get("next.span_type")!==u.BaseServerSpan.handleRequest)return void console.warn(`Unexpected root span type '${a.get("next.span_type")}'. Please report this Next.js issue https://github.com/vercel/next.js`);let r=a.get("next.route");if(r){let t=`${B} ${r}`;e.setAttributes({"next.route":r,"http.route":r,"next.span_name":t}),e.updateName(t)}else e.updateName(`${B} ${x}`)}),s=!!(0,n.getRequestMeta)(e,"minimalMode"),l=async n=>{var o,l;let c=async({previousCacheEntry:a})=>{try{if(!s&&A&&$&&!a)return t.statusCode=404,t.setHeader("x-nextjs-cache","REVALIDATED"),t.end("This page could not be found"),null;let o=await i(n);e.fetchMetrics=Y.renderOpts.fetchMetrics;let l=Y.renderOpts.pendingWaitUntil;l&&r.waitUntil&&(r.waitUntil(l),l=void 0);let c=Y.renderOpts.collectedTags;if(!O)return await (0,h.sendResponse)(L,z,o,Y.renderOpts.pendingWaitUntil),null;{let e=await o.blob(),t=(0,m.toNodeOutgoingHttpHeaders)(o.headers);c&&(t[g.NEXT_CACHE_TAGS_HEADER]=c),!t["content-type"]&&e.type&&(t["content-type"]=e.type);let a=void 0!==Y.renderOpts.collectedRevalidate&&!(Y.renderOpts.collectedRevalidate>=g.INFINITE_CACHE)&&Y.renderOpts.collectedRevalidate,r=void 0===Y.renderOpts.collectedExpire||Y.renderOpts.collectedExpire>=g.INFINITE_CACHE?void 0:Y.renderOpts.collectedExpire;return{value:{kind:w.CachedRouteKind.APP_ROUTE,status:o.status,body:Buffer.from(await e.arrayBuffer()),headers:t},cacheControl:{revalidate:a,expire:r}}}}catch(t){throw(null==a?void 0:a.isStale)&&await C.onRequestError(e,t,{routerKind:"App Router",routePath:x,routeType:"route",revalidateReason:(0,p.getRevalidateReason)({isStaticGeneration:U,isOnDemandRevalidate:A})},T),t}},d=await C.handleResponse({req:e,nextConfig:S,cacheKey:M,routeKind:a.RouteKind.APP_ROUTE,isFallback:!1,prerenderManifest:N,isRoutePPREnabled:!1,isOnDemandRevalidate:A,revalidateOnlyGenerated:$,responseGenerator:c,waitUntil:r.waitUntil,isMinimalMode:s});if(!O)return null;if((null==d||null==(o=d.value)?void 0:o.kind)!==w.CachedRouteKind.APP_ROUTE)throw Object.defineProperty(Error(`Invariant: app-route received invalid cache entry ${null==d||null==(l=d.value)?void 0:l.kind}`),"__NEXT_ERROR_CODE",{value:"E701",enumerable:!1,configurable:!0});s||t.setHeader("x-nextjs-cache",A?"REVALIDATED":d.isMiss?"MISS":d.isStale?"STALE":"HIT"),k&&t.setHeader("Cache-Control","private, no-cache, no-store, max-age=0, must-revalidate");let u=(0,m.fromNodeOutgoingHttpHeaders)(d.value.headers);return s&&O||u.delete(g.NEXT_CACHE_TAGS_HEADER),!d.cacheControl||t.getHeader("Cache-Control")||u.get("Cache-Control")||u.set("Cache-Control",(0,v.getCacheControlHeader)(d.cacheControl)),await (0,h.sendResponse)(L,z,new Response(d.value.body,{headers:u,status:d.value.status||200})),null};F?await l(F):await D.withPropagatedContext(e.headers,()=>D.trace(u.BaseServerSpan.handleRequest,{spanName:`${B} ${x}`,kind:o.SpanKind.SERVER,attributes:{"http.method":B,"http.target":e.url}},l))}catch(t){if(t instanceof f.NoFallbackError||await C.onRequestError(e,t,{routerKind:"App Router",routePath:H,routeType:"route",revalidateReason:(0,p.getRevalidateReason)({isStaticGeneration:U,isOnDemandRevalidate:A})}),O)throw t;return await (0,h.sendResponse)(L,z,new Response(null,{status:500})),null}}e.s(["handler",()=>A,"patchFetch",()=>T,"routeModule",()=>C,"serverHooks",()=>N,"workAsyncStorage",()=>E,"workUnitAsyncStorage",()=>k],89897)}];

//# sourceMappingURL=%5Broot-of-the-server%5D__2e910c86._.js.map