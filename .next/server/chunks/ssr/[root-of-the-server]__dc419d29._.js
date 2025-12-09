module.exports=[93695,(a,b,c)=>{b.exports=a.x("next/dist/shared/lib/no-fallback-error.external.js",()=>require("next/dist/shared/lib/no-fallback-error.external.js"))},62251,a=>{a.n(a.i(90954))},61755,a=>{a.n(a.i(61225))},22430,a=>{a.n(a.i(6744))},19029,a=>{a.n(a.i(21071))},70780,a=>{a.n(a.i(43613))},14893,a=>{a.n(a.i(91256))},93003,a=>{"use strict";let b=(0,a.i(6202).registerClientReference)(function(){throw Error("Attempted to call GraduateApplicationsList() from the server but GraduateApplicationsList is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"[project]/Desktop/CertiChain/components/dashboards/graduate/applications-list.tsx <module evaluation>","GraduateApplicationsList");a.s(["GraduateApplicationsList",0,b])},99900,a=>{"use strict";let b=(0,a.i(6202).registerClientReference)(function(){throw Error("Attempted to call GraduateApplicationsList() from the server but GraduateApplicationsList is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"[project]/Desktop/CertiChain/components/dashboards/graduate/applications-list.tsx","GraduateApplicationsList");a.s(["GraduateApplicationsList",0,b])},63872,a=>{"use strict";a.i(93003);var b=a.i(99900);a.n(b)},96544,a=>{"use strict";var b=a.i(96831),c=a.i(6445),d=a.i(63872);a.i(79455);var e=a.i(44122);async function f(){let a=await (0,c.createClient)(),{data:{user:f},error:g}=await a.auth.getUser();(g||!f)&&(0,e.redirect)("/auth/login");let{data:h}=await a.from("users").select("*").eq("id",f.id).single();h&&"graduate"===h.role||(0,e.redirect)("/auth/login");let{data:i}=await a.from("applications").select(`
      *,
      jobs (
        title,
        company,
        location,
        users!jobs_employer_id_fkey (
          organization
        )
      ),
      certificates (
        degree,
        field_of_study
      )
    `).eq("applicant_id",f.id).order("applied_at",{ascending:!1}),j=i?.map(a=>({...a,jobs:{...a.jobs,users:Array.isArray(a.jobs.users)?a.jobs.users[0]:a.jobs.users}}))||[];return(0,b.jsx)("main",{className:"container mx-auto px-4 py-8",children:(0,b.jsx)(d.GraduateApplicationsList,{applications:j})})}a.s(["default",()=>f])}];

//# sourceMappingURL=%5Broot-of-the-server%5D__dc419d29._.js.map