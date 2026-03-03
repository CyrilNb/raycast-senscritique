"use strict";var C=Object.defineProperty;var I=Object.getOwnPropertyDescriptor;var U=Object.getOwnPropertyNames;var M=Object.prototype.hasOwnProperty;var k=(e,t)=>{for(var i in t)C(e,i,{get:t[i],enumerable:!0})},N=(e,t,i,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of U(t))!M.call(e,a)&&a!==i&&C(e,a,{get:()=>t[a],enumerable:!(n=I(t,a))||n.enumerable});return e};var j=e=>N(C({},"__esModule",{value:!0}),e);var ce={};k(ce,{default:()=>x});module.exports=j(ce);var r=require("@raycast/api"),u=require("react"),o=require("react/jsx-runtime"),q="https://apollo.senscritique.com/graphql",B=80,_=220,D=12,V=40,H=`
  query SearchAutocomplete($keywords: String!, $universe: String, $limit: Int) {
    searchAutocomplete(keywords: $keywords, universe: $universe, limit: $limit) {
      items {
        product {
          id
          title
          originalTitle
          url
          universe
          dateRelease
          dateReleaseOriginal
          medias {
            picture
          }
        }
      }
    }
  }
`,Q=`
  query SearchProductExplorer(
    $query: String
    $offset: Int
    $limit: Int
    $filters: [SearchFilter]
    $sortBy: SearchProductExplorerSort
  ) {
    searchProductExplorer(
      query: $query
      offset: $offset
      limit: $limit
      filters: $filters
      sortBy: $sortBy
    ) {
      items {
        id
        title
        originalTitle
        url
        universe
        yearOfProduction
        dateRelease
        dateReleaseOriginal
        rating
        medias {
          picture
        }
        stats {
          ratingCount
        }
      }
    }
  }
`;function x(e){let t=e.arguments.title?.trim()??"",[i,n]=(0,u.useState)(t),[a,c]=(0,u.useState)([]),[f,l]=(0,u.useState)("all"),[A,h]=(0,u.useState)(!1),[T,S]=(0,u.useState)(),d=(0,u.useMemo)(()=>i.trim(),[i]),g=(0,u.useMemo)(()=>[...f==="all"?a:a.filter(R=>R.type===f)].sort(ue),[a,f]);return(0,u.useEffect)(()=>{if(!d){c([]),S(void 0),h(!1);return}let s=new AbortController;c([]),S(void 0),h(!0);let R=setTimeout(async()=>{try{let m=await J(d,s.signal);!s.signal.aborted&&m.length>0&&c(p=>P(m,p))}catch{}},B),O=setTimeout(async()=>{try{let m=await W(d,s.signal);s.signal.aborted||c(m)}catch(m){if(!s.signal.aborted){let p=m instanceof Error?m.message:"Erreur inconnue";S(p),console.error("\xC9chec de la recherche compl\xE8te SensCritique",{query:d,message:p})}}finally{s.signal.aborted||h(!1)}},_);return()=>{clearTimeout(R),clearTimeout(O),s.abort()}},[d]),(0,o.jsxs)(r.List,{isLoading:A,searchText:i,onSearchTextChange:n,searchBarPlaceholder:"Rechercher films, s\xE9ries, livres, jeux vid\xE9o... (Entr\xE9e: d\xE9tails, Maj+Entr\xE9e: ouvrir)",throttle:!0,children:[!d&&(0,o.jsx)(r.List.EmptyView,{icon:r.Icon.MagnifyingGlass,title:"Saisissez un titre",description:"Entr\xE9e ouvre les d\xE9tails. Maj+Entr\xE9e ouvre l'URL SensCritique."}),!!d&&!!T&&g.length===0&&(0,o.jsx)(r.List.EmptyView,{icon:r.Icon.ExclamationMark,title:"Recherche impossible",description:T}),!!d&&!A&&g.length===0&&!T&&(0,o.jsx)(r.List.EmptyView,{icon:r.Icon.Document,title:"Aucun r\xE9sultat",description:"Essayez un autre titre ou changez de filtre."}),!!d&&(0,o.jsx)(r.List.Item,{id:"filters-row",icon:r.Icon.Filter,title:ae(a,f),accessories:[{text:`${g.length} r\xE9sultats`}],actions:(0,o.jsxs)(r.ActionPanel,{children:[(0,o.jsx)(r.Action,{title:"Filtre suivant",onAction:()=>l(se(f,a))}),(0,o.jsx)(r.Action,{title:"Filtre: Tout",onAction:()=>l("all")}),(0,o.jsx)(r.Action,{title:"Filtre: Film",onAction:()=>l("film")}),(0,o.jsx)(r.Action,{title:"Filtre: S\xE9rie",onAction:()=>l("serie")}),(0,o.jsx)(r.Action,{title:"Filtre: Livre",onAction:()=>l("livre")}),(0,o.jsx)(r.Action,{title:"Filtre: Jeux vid\xE9o",onAction:()=>l("jeu")})]})}),g.map(s=>(0,o.jsx)(r.List.Item,{icon:te(s),title:s.title,subtitle:ee(s),accessories:re(s),actions:(0,o.jsxs)(r.ActionPanel,{children:[(0,o.jsx)(r.Action.Push,{title:"Afficher les d\xE9tails",target:(0,o.jsx)(G,{result:s})}),(0,o.jsx)(r.Action.OpenInBrowser,{title:"Ouvrir dans le navigateur \u21E7\u21A9",url:s.url,shortcut:{modifiers:["shift"],key:"enter"}}),(0,o.jsx)(r.Action.CopyToClipboard,{title:"Copier l'URL",content:s.url}),(0,o.jsx)(r.Action,{title:"Filtre: Tout",onAction:()=>l("all")}),(0,o.jsx)(r.Action,{title:"Filtre: Film",onAction:()=>l("film")}),(0,o.jsx)(r.Action,{title:"Filtre: S\xE9rie",onAction:()=>l("serie")}),(0,o.jsx)(r.Action,{title:"Filtre: Livre",onAction:()=>l("livre")}),(0,o.jsx)(r.Action,{title:"Filtre: Jeux vid\xE9o",onAction:()=>l("jeu")})]})},s.id))]})}function G({result:e}){return(0,o.jsx)(r.Detail,{markdown:ie(e),metadata:z(e),actions:(0,o.jsxs)(r.ActionPanel,{children:[(0,o.jsx)(r.Action.OpenInBrowser,{title:"Ouvrir dans le navigateur \u21E7\u21A9",url:e.url}),(0,o.jsx)(r.Action.CopyToClipboard,{title:"Copier l'URL",content:e.url})]})})}function z(e){return(0,o.jsxs)(r.Detail.Metadata,{children:[(0,o.jsx)(r.Detail.Metadata.Label,{title:"Type",text:{value:y(e.type),color:r.Color.PrimaryText}}),(0,o.jsx)(r.Detail.Metadata.Label,{title:"Ann\xE9e",text:e.year?{value:String(e.year),color:r.Color.PrimaryText}:{value:"Inconnue",color:r.Color.SecondaryText}}),(0,o.jsx)(r.Detail.Metadata.Label,{title:"Note communaut\xE9",text:e.communityRating?{value:e.communityRating,color:r.Color.Orange}:{value:"Non not\xE9e",color:r.Color.SecondaryText}}),(0,o.jsx)(r.Detail.Metadata.Label,{title:"Nombre d'avis",text:e.ratingCount?{value:w(e.ratingCount),color:r.Color.PrimaryText}:{value:"Aucun avis",color:r.Color.SecondaryText}}),!!e.originalTitle&&e.originalTitle!==e.title&&(0,o.jsx)(r.Detail.Metadata.Label,{title:"Titre original",text:{value:e.originalTitle,color:r.Color.PrimaryText}}),(0,o.jsx)(r.Detail.Metadata.Link,{title:"SensCritique",text:"Ouvrir la fiche",target:e.url})]})}async function J(e,t){let n=(await F("SearchAutocomplete",{keywords:e,universe:null,limit:D},H,t)).data?.searchAutocomplete?.items??[];return $(n.map(a=>a.product).filter(a=>a!==void 0).map(E).filter(a=>a!==void 0))}async function W(e,t){let n=(await F("SearchProductExplorer",{query:e,offset:0,limit:V,filters:[{identifier:"universe",termValues:["movie","tvShow","book","game"]}],sortBy:"RELEVANCE"},Q,t)).data?.searchProductExplorer?.items??[];return $(n.map(E).filter(a=>a!==void 0))}async function F(e,t,i,n){let a=await fetch(q,{method:"POST",signal:n,headers:{"content-type":"application/json",accept:"application/json"},body:JSON.stringify({operationName:e,variables:t,query:i})});if(!a.ok)throw new Error(`HTTP ${a.status}`);let c=await a.json();if(c.errors&&c.errors.length>0){let f=c.errors.map(l=>l.message).filter(Boolean).join(" | ");throw new Error(f||"GraphQL error")}return c}function P(e,t){let i=new Map;for(let n of e)i.set(n.url,n);for(let n of t){let a=i.get(n.url);if(!a){i.set(n.url,n);continue}i.set(n.url,{...a,originalTitle:a.originalTitle||n.originalTitle,year:a.year||n.year,posterUrl:a.posterUrl||n.posterUrl,communityRating:a.communityRating||n.communityRating,ratingCount:a.ratingCount||n.ratingCount})}return[...i.values()]}function E(e){let t=X(e.url),i=K(t,e.universe);if(!t||!i)return;let n=v(e.title||e.originalTitle);if(n)return{id:`${i}-${e.id}`,title:n,originalTitle:v(e.originalTitle),url:t,type:i,year:Y(e),posterUrl:e.medias?.picture,communityRating:Z(e.rating),ratingCount:e.stats?.ratingCount}}function $(e){return P(e,[])}function Y(e){if(e.yearOfProduction&&Number.isInteger(e.yearOfProduction))return e.yearOfProduction;for(let t of[e.dateReleaseOriginal,e.dateRelease]){if(!t)continue;let i=Number.parseInt(t.slice(0,4),10);if(!Number.isNaN(i)&&i>0)return i}}function K(e,t){if(e){let i=e.toLowerCase();if(i.includes("/film/")||i.includes("/movie/"))return"film";if(i.includes("/serie/")||i.includes("/series/"))return"serie";if(i.includes("/livre/")||i.includes("/book/"))return"livre";if(i.includes("/jeuvideo/")||i.includes("/game/"))return"jeu"}if(t===1)return"film";if(t===2)return"livre";if(t===3)return"jeu";if(t===4||t===5||t===32)return"serie"}function X(e){if(e){if(e.startsWith("http://")||e.startsWith("https://"))return e;if(e.startsWith("/"))return`https://www.senscritique.com${e}`;if(e.startsWith("www.senscritique.com"))return`https://${e}`}}function Z(e){if(!(typeof e!="number"||Number.isNaN(e))&&!(e<0||e>10))return`${e.toFixed(1)}/10`}function v(e){return(e||"").replace(/\s+/g," ").trim()||void 0}function ee(e){let t=y(e.type);return e.year?`${t} \xB7 ${e.year}`:t}function te(e){return e.posterUrl?{source:e.posterUrl}:ne(e.type)}function re(e){let t=[];return t.push({tag:e.communityRating?{value:`Communaut\xE9 ${e.communityRating}`,color:r.Color.Orange}:{value:"non not\xE9e",color:r.Color.SecondaryText},tooltip:"Note communautaire"}),t.push({text:e.ratingCount&&e.ratingCount>0?{value:`${w(e.ratingCount)} avis`,color:r.Color.SecondaryText}:{value:"Aucun avis",color:r.Color.SecondaryText},tooltip:"Nombre d'avis communautaires"}),t}function ie(e){let t=[];return t.push(`# ${e.title}`),t.push(`${y(e.type)}${e.year?` \xB7 ${e.year}`:""}`),e.originalTitle&&e.originalTitle!==e.title&&t.push(`*${e.originalTitle}*`),e.posterUrl&&t.push(`![Affiche](${e.posterUrl})`),t.join(`

`)}function y(e){return e==="film"?"Film":e==="serie"?"S\xE9rie":e==="livre"?"Livre":"Jeu vid\xE9o"}function ne(e){return e==="film"?r.Icon.FilmStrip:e==="serie"?r.Icon.Video:e==="livre"?r.Icon.Book:r.Icon.GameController}function b(e,t){return e.filter(i=>i.type===t).length}function oe(e,t){return t==="all"?e.length:b(e,t)}function ae(e,t){return["all",...L(e)].map(n=>`${n===t?"\u25CF":"\u25CB"} ${le(n).toUpperCase()} (${oe(e,n)})`).join(" \xB7 ")}function L(e){let t=["film","serie","livre","jeu"];return[...t].sort((i,n)=>{let a=b(e,n)-b(e,i);return a!==0?a:t.indexOf(i)-t.indexOf(n)})}function se(e,t){let i=["all",...L(t)],n=i.indexOf(e);return n<0?"all":i[(n+1)%i.length]}function le(e){return e==="all"?"Tout":y(e)}function ue(e,t){let i=e.ratingCount??0,n=t.ratingCount??0;return i!==n?n-i:e.title.localeCompare(t.title)}function w(e){return e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}
