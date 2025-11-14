import{j as o}from"./jsx-runtime-BjG_zV1W.js";import{r as f,R as Re}from"./index-yIsmwZOr.js";import{u as He,d as Pe,s as S,B as Me,m as Be,a as ke,g as De,c as we,b as ze,i as A}from"./createSimplePaletteValueFilter-CRX-3kTd.js";import{b as Ie,e as Ne,j as V,u as je,f as Le,l as C,m as We,g as Te}from"./DefaultPropsProvider-DCwxmE2I.js";import{r as $e,m as Ae,a as Ve,T as W}from"./Typography-vyusV72h.js";import{u as Ee}from"./index-D10l0Ysv.js";function Fe(){const e=Ee(Ne);return e[Ie]||e}function Oe(e){var c;const{elementType:r,externalSlotProps:t,ownerState:s,skipResolvingSlotProps:a=!1,...n}=e,l=a?{}:$e(t,s),{props:p,internalRef:h}=Ae({...n,externalSlotProps:l}),u=He(h,l==null?void 0:l.ref,(c=e.additionalProps)==null?void 0:c.ref);return Ve(r,{...p,ref:u},s)}const Ue=Pe(o.jsx("path",{d:"M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"})),_e=S(Me,{name:"MuiBreadcrumbCollapsed"})(Be(({theme:e})=>({display:"flex",marginLeft:`calc(${e.spacing(1)} * 0.5)`,marginRight:`calc(${e.spacing(1)} * 0.5)`,...e.palette.mode==="light"?{backgroundColor:e.palette.grey[100],color:e.palette.grey[700]}:{backgroundColor:e.palette.grey[700],color:e.palette.grey[100]},borderRadius:2,"&:hover, &:focus":{...e.palette.mode==="light"?{backgroundColor:e.palette.grey[200]}:{backgroundColor:e.palette.grey[600]}},"&:active":{boxShadow:e.shadows[0],...e.palette.mode==="light"?{backgroundColor:V(e.palette.grey[200],.12)}:{backgroundColor:V(e.palette.grey[600],.12)}}}))),qe=S(Ue)({width:24,height:16});function Ge(e){const{slots:r={},slotProps:t={},...s}=e,a=e;return o.jsx("li",{children:o.jsx(_e,{focusRipple:!0,...s,ownerState:a,children:o.jsx(qe,{as:r.CollapsedIcon,ownerState:a,...t.collapsedIcon})})})}function Je(e){return De("MuiBreadcrumbs",e)}const Ke=ke("MuiBreadcrumbs",["root","ol","li","separator"]),Qe=e=>{const{classes:r}=e;return we({root:["root"],li:["li"],ol:["ol"],separator:["separator"]},Je,r)},Xe=S(W,{name:"MuiBreadcrumbs",slot:"Root",overridesResolver:(e,r)=>[{[`& .${Ke.li}`]:r.li},r.root]})({}),Ye=S("ol",{name:"MuiBreadcrumbs",slot:"Ol"})({display:"flex",flexWrap:"wrap",alignItems:"center",padding:0,margin:0,listStyle:"none"}),Ze=S("li",{name:"MuiBreadcrumbs",slot:"Separator"})({display:"flex",userSelect:"none",marginLeft:8,marginRight:8});function er(e,r,t,s){return e.reduce((a,n,l)=>(l<e.length-1?a=a.concat(n,o.jsx(Ze,{"aria-hidden":!0,className:r,ownerState:s,children:t},`separator-${l}`)):a.push(n),a),[])}const rr=f.forwardRef(function(r,t){const s=je({props:r,name:"MuiBreadcrumbs"}),{children:a,className:n,component:l="nav",slots:p={},slotProps:h={},expandText:u="Show path",itemsAfterCollapse:g=1,itemsBeforeCollapse:c=1,maxItems:y=8,separator:x="/",...R}=s,[H,M]=f.useState(!1),m={...s,component:l,expanded:H,expandText:u,itemsAfterCollapse:g,itemsBeforeCollapse:c,maxItems:y,separator:x},v=Qe(m),P=Oe({elementType:p.CollapsedIcon,externalSlotProps:h.collapsedIcon,ownerState:m}),z=f.useRef(null),b=i=>{const N=()=>{M(!0);const $=z.current.querySelector("a[href],button,[tabindex]");$&&$.focus()};return c+g>=i.length?i:[...i.slice(0,c),o.jsx(Ge,{"aria-label":u,slots:{CollapsedIcon:p.CollapsedIcon},slotProps:{collapsedIcon:P},onClick:N},"ellipsis"),...i.slice(i.length-g,i.length)]},I=f.Children.toArray(a).filter(i=>f.isValidElement(i)).map((i,N)=>o.jsx("li",{className:v.li,children:i},`child-${N}`));return o.jsx(Xe,{ref:t,component:l,color:"textSecondary",className:Le(v.root,n),ownerState:m,...R,children:o.jsx(Ye,{className:v.ol,ref:z,ownerState:m,children:er(H||y&&I.length<=y?I:b(I),v.separator,x,m)})})});function or(e){return De("MuiLink",e)}const tr=ke("MuiLink",["root","underlineNone","underlineHover","underlineAlways","button","focusVisible"]),ar=({theme:e,ownerState:r})=>{const t=r.color;if("colorSpace"in e&&e.colorSpace){const n=C(e,`palette.${t}.main`)||C(e,`palette.${t}`)||r.color;return e.alpha(n,.4)}const s=C(e,`palette.${t}.main`,!1)||C(e,`palette.${t}`,!1)||r.color,a=C(e,`palette.${t}.mainChannel`)||C(e,`palette.${t}Channel`);return"vars"in e&&a?`rgba(${a} / 0.4)`:We(s,.4)},E={primary:!0,secondary:!0,error:!0,info:!0,success:!0,warning:!0,textPrimary:!0,textSecondary:!0,textDisabled:!0},sr=e=>{const{classes:r,component:t,focusVisible:s,underline:a}=e,n={root:["root",`underline${Te(a)}`,t==="button"&&"button",s&&"focusVisible"]};return we(n,or,r)},lr=S(W,{name:"MuiLink",slot:"Root",overridesResolver:(e,r)=>{const{ownerState:t}=e;return[r.root,r[`underline${Te(t.underline)}`],t.component==="button"&&r.button]}})(Be(({theme:e})=>({variants:[{props:{underline:"none"},style:{textDecoration:"none"}},{props:{underline:"hover"},style:{textDecoration:"none","&:hover":{textDecoration:"underline"}}},{props:{underline:"always"},style:{textDecoration:"underline","&:hover":{textDecorationColor:"inherit"}}},{props:({underline:r,ownerState:t})=>r==="always"&&t.color!=="inherit",style:{textDecorationColor:"var(--Link-underlineColor)"}},{props:({underline:r,ownerState:t})=>r==="always"&&t.color==="inherit",style:e.colorSpace?{textDecorationColor:e.alpha("currentColor",.4)}:null},...Object.entries(e.palette).filter(ze()).map(([r])=>({props:{underline:"always",color:r},style:{"--Link-underlineColor":e.alpha((e.vars||e).palette[r].main,.4)}})),{props:{underline:"always",color:"textPrimary"},style:{"--Link-underlineColor":e.alpha((e.vars||e).palette.text.primary,.4)}},{props:{underline:"always",color:"textSecondary"},style:{"--Link-underlineColor":e.alpha((e.vars||e).palette.text.secondary,.4)}},{props:{underline:"always",color:"textDisabled"},style:{"--Link-underlineColor":(e.vars||e).palette.text.disabled}},{props:{component:"button"},style:{position:"relative",WebkitTapHighlightColor:"transparent",backgroundColor:"transparent",outline:0,border:0,margin:0,borderRadius:0,padding:0,cursor:"pointer",userSelect:"none",verticalAlign:"middle",MozAppearance:"none",WebkitAppearance:"none","&::-moz-focus-inner":{borderStyle:"none"},[`&.${tr.focusVisible}`]:{outline:"auto"}}}]}))),nr=f.forwardRef(function(r,t){const s=je({props:r,name:"MuiLink"}),a=Fe(),{className:n,color:l="primary",component:p="a",onBlur:h,onFocus:u,TypographyClasses:g,underline:c="always",variant:y="inherit",sx:x,...R}=s,[H,M]=f.useState(!1),m=b=>{A(b.target)||M(!1),h&&h(b)},v=b=>{A(b.target)&&M(!0),u&&u(b)},P={...s,color:l,component:p,focusVisible:H,underline:c,variant:y},z=sr(P);return o.jsx(lr,{color:l,className:Le(z.root,n),classes:g,component:p,onBlur:m,onFocus:v,ref:t,ownerState:P,variant:y,...R,sx:[...E[l]===void 0?[{color:l}]:[],...Array.isArray(x)?x:[x]],style:{...R.style,...c==="always"&&l!=="inherit"&&!E[l]&&{"--Link-underlineColor":ar({theme:a,ownerState:P})}}})}),ir=Pe(o.jsx("path",{d:"M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"})),d=Re.forwardRef(({items:e,separator:r=o.jsx(ir,{fontSize:"small"}),...t},s)=>o.jsx(rr,{ref:s,separator:r,"aria-label":"breadcrumb",...t,children:e.map((a,n)=>n===e.length-1?o.jsx(W,{color:"text.primary",children:a.label},n):o.jsx(nr,{href:a.href,onClick:a.onClick,underline:"hover",color:"primary",children:a.label},n))}));d.displayName="Breadcrumb";d.__docgenInfo={description:`Breadcrumb navigation component.
The last item is always rendered as text (current page).

@example
\`\`\`tsx
<Breadcrumb
  items={[
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'Product Details' }
  ]}
/>
\`\`\``,methods:[],displayName:"Breadcrumb",props:{items:{required:!0,tsType:{name:"Array",elements:[{name:"BreadcrumbItem"}],raw:"BreadcrumbItem[]"},description:"Array of breadcrumb items to display"},separator:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:`Custom separator between breadcrumbs
@default NavigateNextIcon`,defaultValue:{value:'<NavigateNextIcon fontSize="small" />',computed:!1}}},composes:["Omit"]};const fr={title:"Components/Breadcrumb",component:d,parameters:{layout:"centered",docs:{description:{component:`The Breadcrumb component provides navigation context and allows users to navigate back through the hierarchy.
The last item is always rendered as text to indicate the current page.`}}},tags:["autodocs"],argTypes:{items:{description:"Array of breadcrumb items to display"}}},B={args:{items:[{label:"Home",href:"/"},{label:"Products",href:"/products"},{label:"Product Details"}]}},k={args:{items:[{label:"Dashboard",href:"/dashboard"},{label:"Settings"}]}},D={args:{items:[{label:"Home",href:"/"},{label:"Category",href:"/category"},{label:"Subcategory",href:"/category/subcategory"},{label:"Product Type",href:"/category/subcategory/type"},{label:"Product Details"}]}},w={args:{items:[{label:"Home",href:"/"},{label:"Products",href:"/products"},{label:"Product Details"}],separator:"/"}},j={render:()=>o.jsx(d,{items:[{label:"Home",href:"/"},{label:"Products",href:"/products"},{label:"Product Details"}]})},L={args:{items:[{label:"Home",href:"/",onClick:e=>{e.preventDefault(),alert("Home clicked!")}},{label:"Products",href:"/products",onClick:e=>{e.preventDefault(),alert("Products clicked!")}},{label:"Current Page"}]}},T={render:()=>o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"24px",minWidth:"500px"},children:[o.jsxs("div",{children:[o.jsx("div",{style:{marginBottom:"8px",fontSize:"12px",fontWeight:600,color:"#666"},children:"Two Levels"}),o.jsx(d,{items:[{label:"Dashboard",href:"/dashboard"},{label:"Settings"}]})]}),o.jsxs("div",{children:[o.jsx("div",{style:{marginBottom:"8px",fontSize:"12px",fontWeight:600,color:"#666"},children:"Three Levels (Default)"}),o.jsx(d,{items:[{label:"Home",href:"/"},{label:"Products",href:"/products"},{label:"Product Details"}]})]}),o.jsxs("div",{children:[o.jsx("div",{style:{marginBottom:"8px",fontSize:"12px",fontWeight:600,color:"#666"},children:"Many Levels"}),o.jsx(d,{items:[{label:"Home",href:"/"},{label:"Category",href:"/category"},{label:"Subcategory",href:"/subcategory"},{label:"Product Type",href:"/type"},{label:"Product Details"}]})]}),o.jsxs("div",{children:[o.jsx("div",{style:{marginBottom:"8px",fontSize:"12px",fontWeight:600,color:"#666"},children:"Custom Separator (/)"}),o.jsx(d,{separator:"/",items:[{label:"Home",href:"/"},{label:"Products",href:"/products"},{label:"Product Details"}]})]})]})};var F,O,U,_,q;B.parameters={...B.parameters,docs:{...(F=B.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    items: [{
      label: 'Home',
      href: '/'
    }, {
      label: 'Products',
      href: '/products'
    }, {
      label: 'Product Details'
    }]
  }
}`,...(U=(O=B.parameters)==null?void 0:O.docs)==null?void 0:U.source},description:{story:"Basic breadcrumb navigation with three levels",...(q=(_=B.parameters)==null?void 0:_.docs)==null?void 0:q.description}}};var G,J,K,Q,X;k.parameters={...k.parameters,docs:{...(G=k.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    items: [{
      label: 'Dashboard',
      href: '/dashboard'
    }, {
      label: 'Settings'
    }]
  }
}`,...(K=(J=k.parameters)==null?void 0:J.docs)==null?void 0:K.source},description:{story:"Breadcrumb with two levels",...(X=(Q=k.parameters)==null?void 0:Q.docs)==null?void 0:X.description}}};var Y,Z,ee,re,oe;D.parameters={...D.parameters,docs:{...(Y=D.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  args: {
    items: [{
      label: 'Home',
      href: '/'
    }, {
      label: 'Category',
      href: '/category'
    }, {
      label: 'Subcategory',
      href: '/category/subcategory'
    }, {
      label: 'Product Type',
      href: '/category/subcategory/type'
    }, {
      label: 'Product Details'
    }]
  }
}`,...(ee=(Z=D.parameters)==null?void 0:Z.docs)==null?void 0:ee.source},description:{story:"Breadcrumb with many levels",...(oe=(re=D.parameters)==null?void 0:re.docs)==null?void 0:oe.description}}};var te,ae,se,le,ne;w.parameters={...w.parameters,docs:{...(te=w.parameters)==null?void 0:te.docs,source:{originalSource:`{
  args: {
    items: [{
      label: 'Home',
      href: '/'
    }, {
      label: 'Products',
      href: '/products'
    }, {
      label: 'Product Details'
    }],
    separator: '/'
  }
}`,...(se=(ae=w.parameters)==null?void 0:ae.docs)==null?void 0:se.source},description:{story:"Breadcrumb with custom separator",...(ne=(le=w.parameters)==null?void 0:le.docs)==null?void 0:ne.description}}};var ie,ce,de,pe,ue;j.parameters={...j.parameters,docs:{...(ie=j.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  render: () => <Breadcrumb items={[{
    label: 'Home',
    href: '/'
  }, {
    label: 'Products',
    href: '/products'
  }, {
    label: 'Product Details'
  }]} />
}`,...(de=(ce=j.parameters)==null?void 0:ce.docs)==null?void 0:de.source},description:{story:"Breadcrumb with icon as first item",...(ue=(pe=j.parameters)==null?void 0:pe.docs)==null?void 0:ue.description}}};var me,be,fe,he,ge;L.parameters={...L.parameters,docs:{...(me=L.parameters)==null?void 0:me.docs,source:{originalSource:`{
  args: {
    items: [{
      label: 'Home',
      href: '/',
      onClick: e => {
        e.preventDefault();
        alert('Home clicked!');
      }
    }, {
      label: 'Products',
      href: '/products',
      onClick: e => {
        e.preventDefault();
        alert('Products clicked!');
      }
    }, {
      label: 'Current Page'
    }]
  }
}`,...(fe=(be=L.parameters)==null?void 0:be.docs)==null?void 0:fe.source},description:{story:"Breadcrumb with click handlers",...(ge=(he=L.parameters)==null?void 0:he.docs)==null?void 0:ge.description}}};var ye,xe,ve,Ce,Se;T.parameters={...T.parameters,docs:{...(ye=T.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    minWidth: '500px'
  }}>
      <div>
        <div style={{
        marginBottom: '8px',
        fontSize: '12px',
        fontWeight: 600,
        color: '#666'
      }}>
          Two Levels
        </div>
        <Breadcrumb items={[{
        label: 'Dashboard',
        href: '/dashboard'
      }, {
        label: 'Settings'
      }]} />
      </div>
      
      <div>
        <div style={{
        marginBottom: '8px',
        fontSize: '12px',
        fontWeight: 600,
        color: '#666'
      }}>
          Three Levels (Default)
        </div>
        <Breadcrumb items={[{
        label: 'Home',
        href: '/'
      }, {
        label: 'Products',
        href: '/products'
      }, {
        label: 'Product Details'
      }]} />
      </div>
      
      <div>
        <div style={{
        marginBottom: '8px',
        fontSize: '12px',
        fontWeight: 600,
        color: '#666'
      }}>
          Many Levels
        </div>
        <Breadcrumb items={[{
        label: 'Home',
        href: '/'
      }, {
        label: 'Category',
        href: '/category'
      }, {
        label: 'Subcategory',
        href: '/subcategory'
      }, {
        label: 'Product Type',
        href: '/type'
      }, {
        label: 'Product Details'
      }]} />
      </div>
      
      <div>
        <div style={{
        marginBottom: '8px',
        fontSize: '12px',
        fontWeight: 600,
        color: '#666'
      }}>
          Custom Separator (/)
        </div>
        <Breadcrumb separator="/" items={[{
        label: 'Home',
        href: '/'
      }, {
        label: 'Products',
        href: '/products'
      }, {
        label: 'Product Details'
      }]} />
      </div>
    </div>
}`,...(ve=(xe=T.parameters)==null?void 0:xe.docs)==null?void 0:ve.source},description:{story:"All breadcrumb variations for comparison",...(Se=(Ce=T.parameters)==null?void 0:Ce.docs)==null?void 0:Se.description}}};const hr=["Default","TwoLevels","ManyLevels","CustomSeparator","WithIcon","WithClickHandlers","AllVariations"];export{T as AllVariations,w as CustomSeparator,B as Default,D as ManyLevels,k as TwoLevels,L as WithClickHandlers,j as WithIcon,hr as __namedExportsOrder,fr as default};
