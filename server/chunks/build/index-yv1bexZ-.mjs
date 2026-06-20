import { defineComponent, ref, mergeProps, hasInjectionContext, inject, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { _ as _export_sfc, a as __nuxt_component_1$1, u as useNuxtApp } from './server.mjs';
import { u as useSeoMeta$1, h as headSymbol } from '../routes/renderer.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'vue-router';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/plugins';
import 'unhead/utils';

function injectHead(nuxtApp) {
  const nuxt = nuxtApp || useNuxtApp();
  return nuxt.ssrContext?.head || nuxt.runWithContext(() => {
    if (hasInjectionContext()) {
      const head = inject(headSymbol);
      if (!head) {
        throw new Error("[nuxt] [unhead] Missing Unhead instance.");
      }
      return head;
    }
  });
}
function useSeoMeta(input, options = {}) {
  const head = options.head || injectHead(options.nuxt);
  return useSeoMeta$1(input, { head, ...options });
}
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "Hero",
  __ssrInlineRender: true,
  emits: ["sectionChange"],
  setup(__props, { emit: __emit }) {
    const canvasRef = ref(null);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<canvas${ssrRenderAttrs(mergeProps({
        ref_key: "canvasRef",
        ref: canvasRef,
        class: "canvas"
      }, _attrs))} data-v-c4f9ea86></canvas>`);
    };
  }
});
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/main/Hero.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const __nuxt_component_0 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$4, [["__scopeId", "data-v-c4f9ea86"]]), { __name: "MainHero" });
ref(false);
ref(null);
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "SectionFirst",
  __ssrInlineRender: true,
  props: {
    section: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      if (__props.section === 0) {
        _push(`<section${ssrRenderAttrs(mergeProps({ class: "section-first" }, _attrs))} data-v-994ffb19><h2 data-v-994ffb19> We build digital solutions </h2><div class="content" data-v-994ffb19><div class="text" data-v-994ffb19><p class="text--top" data-v-994ffb19><span data-v-994ffb19> OUR GOAL </span><span data-v-994ffb19> {for bussiness} </span></p><p class="text--bottom" data-v-994ffb19> Beautiful design is not enough. We create products that solve real business problems and help attract customers to your business. </p></div></div><button data-v-994ffb19><svg width="260" height="61" viewBox="0 0 260 61" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-994ffb19><path d="M256.421 0.5H3.5C1.84315 0.5 0.5 1.84315 0.5 3.5V57.5C0.5 59.1569 1.84314 60.5 3.5 60.5H231.745C232.371 60.5 232.981 60.3045 233.49 59.9408L258.165 42.3065C258.954 41.7433 259.421 40.8343 259.421 39.8657V3.5C259.421 1.84315 258.078 0.5 256.421 0.5Z" fill="currentColor" stroke="currentColor" data-v-994ffb19></path></svg><span data-v-994ffb19> Contact us </span></button></section>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/main/SectionFirst.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const __nuxt_component_2 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$3, [["__scopeId", "data-v-994ffb19"]]), { __name: "MainSectionFirst" });
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "SectionSecond",
  __ssrInlineRender: true,
  props: {
    section: {}
  },
  setup(__props) {
    const data = [
      {
        title: "Startups",
        text: "Launch your product faster, validate ideas, and build a strong foundation for growth."
      },
      {
        title: "Small and medium- sized businesses",
        text: "Attract more customers, automate routine processes, and increase revenue with digital solutions."
      },
      {
        title: " Enterprise companies",
        text: "Scale products, optimize workflows, and develop reliable systems tailored to complex business needs."
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      if (__props.section === 1) {
        _push(`<section${ssrRenderAttrs(mergeProps({ class: "section-second" }, _attrs))} data-v-c3044067><div class="content" data-v-c3044067><div class="text" data-v-c3044067><h2 data-v-c3044067> who needs our services </h2></div><div class="text-bottom" data-v-c3044067><!--[-->`);
        ssrRenderList(data, (item, index2) => {
          _push(`<div class="text-item" data-v-c3044067><h3 data-v-c3044067><span data-v-c3044067> 0${ssrInterpolate(index2 + 1)}</span> <span data-v-c3044067>${ssrInterpolate(item.title)}</span></h3><p data-v-c3044067>${ssrInterpolate(item.text)}</p></div>`);
        });
        _push(`<!--]--></div></div></section>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/main/SectionSecond.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_3 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$2, [["__scopeId", "data-v-c3044067"]]), { __name: "MainSectionSecond" });
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "SectionThird",
  __ssrInlineRender: true,
  props: {
    section: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      if (__props.section > 1) {
        _push(`<section${ssrRenderAttrs(mergeProps({ class: "section-third" }, _attrs))} data-v-d6d3b8b1>`);
        if (__props.section === 2) {
          _push(`<div class="content" data-v-d6d3b8b1><div class="text" data-v-d6d3b8b1><h2 data-v-d6d3b8b1><span data-v-d6d3b8b1> 01 </span><span data-v-d6d3b8b1> Design </span></h2><p class="text--bottom" data-v-d6d3b8b1> We design intuitive digital experiences and distinctive brand identities. By combining UX research, UI design, and strategic branding, we create products that are easy to use, memorable, and built to support business growth. </p></div><button data-v-d6d3b8b1><svg width="360" height="61" viewBox="0 0 260 61" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-d6d3b8b1><path d="M256.421 0.5H3.5C1.84315 0.5 0.5 1.84315 0.5 3.5V57.5C0.5 59.1569 1.84314 60.5 3.5 60.5H231.745C232.371 60.5 232.981 60.3045 233.49 59.9408L258.165 42.3065C258.954 41.7433 259.421 40.8343 259.421 39.8657V3.5C259.421 1.84315 258.078 0.5 256.421 0.5Z" fill="currentColor" stroke="currentColor" data-v-d6d3b8b1></path></svg><span data-v-d6d3b8b1> discus a project </span></button></div>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.section === 3) {
          _push(`<div class="content" data-v-d6d3b8b1><div class="text" data-v-d6d3b8b1><h2 data-v-d6d3b8b1><span data-v-d6d3b8b1> 02 </span><span data-v-d6d3b8b1> web dev </span></h2><p class="text--bottom" data-v-d6d3b8b1> We turn ideas into fully functional digital products. Combining modern frontend technologies with robust backend systems, we create websites, platforms, and web applications that are secure, scalable, and designed for long-term growth. </p></div><button data-v-d6d3b8b1><svg width="360" height="61" viewBox="0 0 260 61" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-d6d3b8b1><path d="M256.421 0.5H3.5C1.84315 0.5 0.5 1.84315 0.5 3.5V57.5C0.5 59.1569 1.84314 60.5 3.5 60.5H231.745C232.371 60.5 232.981 60.3045 233.49 59.9408L258.165 42.3065C258.954 41.7433 259.421 40.8343 259.421 39.8657V3.5C259.421 1.84315 258.078 0.5 256.421 0.5Z" fill="currentColor" stroke="currentColor" data-v-d6d3b8b1></path></svg><span data-v-d6d3b8b1> discus a project </span></button></div>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.section === 4) {
          _push(`<div class="content" data-v-d6d3b8b1><div class="text" data-v-d6d3b8b1><h2 data-v-d6d3b8b1><span data-v-d6d3b8b1> 03 </span><span data-v-d6d3b8b1> tg apps </span></h2><p class="text--bottom" data-v-d6d3b8b1> We develop Telegram bots and Mini Apps that help businesses engage users, automate processes, and drive sales. Our solutions turn Telegram into a high-conversion platform for customer acquisition, support, and product delivery. </p></div><button data-v-d6d3b8b1><svg width="360" height="61" viewBox="0 0 260 61" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-d6d3b8b1><path d="M256.421 0.5H3.5C1.84315 0.5 0.5 1.84315 0.5 3.5V57.5C0.5 59.1569 1.84314 60.5 3.5 60.5H231.745C232.371 60.5 232.981 60.3045 233.49 59.9408L258.165 42.3065C258.954 41.7433 259.421 40.8343 259.421 39.8657V3.5C259.421 1.84315 258.078 0.5 256.421 0.5Z" fill="currentColor" stroke="currentColor" data-v-d6d3b8b1></path></svg><span data-v-d6d3b8b1> discus a project </span></button></div>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.section === 5) {
          _push(`<div class="content" data-v-d6d3b8b1><div class="text" data-v-d6d3b8b1><h2 data-v-d6d3b8b1><span data-v-d6d3b8b1> 04 </span><span data-v-d6d3b8b1> scraping </span></h2><p class="text--bottom" data-v-d6d3b8b1> We develop scraping and data parsing solutions that transform web data into actionable insights. From e-commerce tracking to market analysis, we help businesses automate data collection and stay ahead of the competition. </p></div><button data-v-d6d3b8b1><svg width="360" height="61" viewBox="0 0 260 61" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-d6d3b8b1><path d="M256.421 0.5H3.5C1.84315 0.5 0.5 1.84315 0.5 3.5V57.5C0.5 59.1569 1.84314 60.5 3.5 60.5H231.745C232.371 60.5 232.981 60.3045 233.49 59.9408L258.165 42.3065C258.954 41.7433 259.421 40.8343 259.421 39.8657V3.5C259.421 1.84315 258.078 0.5 256.421 0.5Z" fill="currentColor" stroke="currentColor" data-v-d6d3b8b1></path></svg><span data-v-d6d3b8b1> discus a project </span></button></div>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.section === 6) {
          _push(`<div class="content-marketing" data-v-d6d3b8b1><div class="text" data-v-d6d3b8b1><h2 data-v-d6d3b8b1><span data-v-d6d3b8b1> 05 </span><span data-v-d6d3b8b1> marketing </span></h2><p class="text--bottom" data-v-d6d3b8b1> We help businesses grow through strategic digital marketing. From social media management (SMM) and paid advertising to SEO optimization, we build systems that increase visibility, attract targeted traffic, and turn audiences into paying customers. </p></div><button data-v-d6d3b8b1><svg width="360" height="61" viewBox="0 0 260 61" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-d6d3b8b1><path d="M256.421 0.5H3.5C1.84315 0.5 0.5 1.84315 0.5 3.5V57.5C0.5 59.1569 1.84314 60.5 3.5 60.5H231.745C232.371 60.5 232.981 60.3045 233.49 59.9408L258.165 42.3065C258.954 41.7433 259.421 40.8343 259.421 39.8657V3.5C259.421 1.84315 258.078 0.5 256.421 0.5Z" fill="currentColor" stroke="currentColor" data-v-d6d3b8b1></path></svg><span data-v-d6d3b8b1> discus a project </span></button></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</section>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/main/SectionThird.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_4 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$1, [["__scopeId", "data-v-d6d3b8b1"]]), { __name: "MainSectionThird" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useSeoMeta({
      title: "",
      description: "",
      keywords: "",
      ogTitle: "",
      ogDescription: "",
      ogUrl: "",
      ogImage: "",
      ogType: "website",
      ogLocale: "ru_BY",
      twitterCard: "summary_large_image",
      twitterTitle: "",
      twitterDescription: "",
      twitterImage: ""
    });
    const currentSection = ref(0);
    const handleSectionChange = (step) => {
      currentSection.value = step;
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_MainHero = __nuxt_component_0;
      const _component_Header = __nuxt_component_1$1;
      const _component_MainSectionFirst = __nuxt_component_2;
      const _component_MainSectionSecond = __nuxt_component_3;
      const _component_MainSectionThird = __nuxt_component_4;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "hero-section" }, _attrs))} data-v-305a159b>`);
      _push(ssrRenderComponent(_component_MainHero, { onSectionChange: handleSectionChange }, null, _parent));
      _push(`<div class="content" data-v-305a159b>`);
      if (currentSection.value === 0) {
        _push(`<div class="elipse-1" data-v-305a159b></div>`);
      } else {
        _push(`<!---->`);
      }
      if (currentSection.value === 1) {
        _push(`<div class="elipse-2" data-v-305a159b></div>`);
      } else {
        _push(`<!---->`);
      }
      if (currentSection.value > 0) {
        _push(`<div class="elipse-3" data-v-305a159b></div>`);
      } else {
        _push(`<!---->`);
      }
      if (currentSection.value === 0) {
        _push(ssrRenderComponent(_component_Header, null, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_MainSectionFirst, { section: currentSection.value }, null, _parent));
      _push(ssrRenderComponent(_component_MainSectionSecond, { section: currentSection.value }, null, _parent));
      _push(ssrRenderComponent(_component_MainSectionThird, { section: currentSection.value }, null, _parent));
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-305a159b"]]);

export { index as default };
//# sourceMappingURL=index-yv1bexZ-.mjs.map
