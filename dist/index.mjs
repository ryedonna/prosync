import { defineComponent as v, computed as y, createElementBlock as l, openBlock as s, normalizeClass as x, createCommentVNode as i, renderSlot as h, createElementVNode as p, toDisplayString as b, ref as w, createTextVNode as B, withDirectives as V, vModelDynamic as k, createVNode as P, unref as S } from "vue";
import q from "primevue/dropdown";
const z = ["disabled"], I = {
  key: 0,
  class: "mr-2"
}, j = /* @__PURE__ */ v({
  __name: "ProButton",
  props: {
    variant: { default: "primary" },
    size: { default: "md" },
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    fullWidth: { type: Boolean, default: !1 }
  },
  emits: ["click"],
  setup(e, { emit: u }) {
    const t = e, o = u, n = y(() => {
      const r = "inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2", f = {
        primary: "bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500",
        secondary: "bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500",
        outline: "border-2 border-primary-600 text-primary-600 hover:bg-primary-50 focus:ring-primary-500",
        ghost: "text-primary-600 hover:bg-primary-50 focus:ring-primary-500",
        danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500"
      }, d = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-4 py-2 text-base",
        lg: "px-6 py-3 text-lg"
      }, m = t.disabled || t.loading ? "opacity-50 cursor-not-allowed" : "", a = t.fullWidth ? "w-full" : "";
      return [r, f[t.variant], d[t.size], m, a].join(" ");
    }), c = (r) => {
      !t.disabled && !t.loading && o("click", r);
    };
    return (r, f) => (s(), l("button", {
      class: x(n.value),
      disabled: e.disabled,
      onClick: c
    }, [
      e.loading ? (s(), l("span", I, [...f[0] || (f[0] = [
        p("i", { class: "pi pi-spin pi-spinner" }, null, -1)
      ])])) : i("", !0),
      h(r.$slots, "default")
    ], 10, z));
  }
}), D = {
  key: 0,
  class: "px-6 py-4 border-b border-gray-200"
}, N = { class: "text-lg font-semibold text-gray-900" }, F = { class: "px-6 py-4" }, M = {
  key: 1,
  class: "px-6 py-4 border-t border-gray-200 bg-gray-50"
}, U = /* @__PURE__ */ v({
  __name: "ProCard",
  props: {
    title: { default: "" },
    elevated: { type: Boolean, default: !0 },
    bordered: { type: Boolean, default: !1 },
    hoverable: { type: Boolean, default: !1 }
  },
  setup(e) {
    const u = e, t = y(() => {
      const o = "bg-white rounded-lg overflow-hidden", n = u.elevated ? "shadow-md" : "", c = u.bordered ? "border border-gray-200" : "", r = u.hoverable ? "transition-shadow hover:shadow-lg" : "";
      return [o, n, c, r].filter(Boolean).join(" ");
    });
    return (o, n) => (s(), l("div", {
      class: x(t.value)
    }, [
      o.$slots.header || e.title ? (s(), l("div", D, [
        h(o.$slots, "header", {}, () => [
          p("h3", N, b(e.title), 1)
        ])
      ])) : i("", !0),
      p("div", F, [
        h(o.$slots, "default")
      ]),
      o.$slots.footer ? (s(), l("div", M, [
        h(o.$slots, "footer")
      ])) : i("", !0)
    ], 2));
  }
}), E = { class: "flex flex-col gap-1.5" }, L = ["for"], W = {
  key: 0,
  class: "text-red-500"
}, T = { class: "relative" }, A = ["id", "type", "placeholder", "disabled", "required"], G = {
  key: 0,
  class: "absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none"
}, H = {
  key: 1,
  class: "text-sm text-red-600"
}, J = {
  key: 2,
  class: "text-sm text-gray-500"
}, K = /* @__PURE__ */ v({
  __name: "ProInput",
  props: {
    modelValue: { default: "" },
    label: {},
    placeholder: {},
    type: { default: "text" },
    disabled: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    error: {},
    hint: {},
    size: { default: "md" }
  },
  emits: ["update:modelValue", "blur", "focus"],
  setup(e, { emit: u }) {
    const t = e, o = u, n = w(`input-${Math.random().toString(36).substr(2, 9)}`), c = w(!1), r = y({
      get: () => t.modelValue,
      set: (a) => o("update:modelValue", a)
    }), f = y(() => {
      const a = "block w-full rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0", g = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-4 py-2 text-base",
        lg: "px-5 py-3 text-lg"
      }, $ = t.error ? "border-red-300 focus:border-red-500 focus:ring-red-500" : "border-gray-300 focus:border-primary-500 focus:ring-primary-500", C = t.disabled ? "bg-gray-100 cursor-not-allowed opacity-60" : "bg-white";
      return [a, g[t.size], $, C].join(" ");
    }), d = (a) => {
      c.value = !1, o("blur", a);
    }, m = (a) => {
      c.value = !0, o("focus", a);
    };
    return (a, g) => (s(), l("div", E, [
      e.label ? (s(), l("label", {
        key: 0,
        for: n.value,
        class: "text-sm font-medium text-gray-700"
      }, [
        B(b(e.label) + " ", 1),
        e.required ? (s(), l("span", W, "*")) : i("", !0)
      ], 8, L)) : i("", !0),
      p("div", T, [
        V(p("input", {
          id: n.value,
          "onUpdate:modelValue": g[0] || (g[0] = ($) => r.value = $),
          type: e.type,
          placeholder: e.placeholder,
          disabled: e.disabled,
          required: e.required,
          class: x(f.value),
          onBlur: d,
          onFocus: m
        }, null, 42, A), [
          [k, r.value]
        ]),
        a.$slots.icon ? (s(), l("div", G, [
          h(a.$slots, "icon")
        ])) : i("", !0)
      ]),
      e.error ? (s(), l("p", H, b(e.error), 1)) : e.hint ? (s(), l("p", J, b(e.hint), 1)) : i("", !0)
    ]));
  }
}), O = { class: "flex flex-col gap-2" }, Q = ["for"], R = {
  key: 0,
  class: "text-red-500"
}, X = {
  key: 1,
  class: "text-sm text-red-600"
}, Y = {
  key: 2,
  class: "text-sm text-gray-500"
}, Z = /* @__PURE__ */ v({
  __name: "ProSelect",
  props: {
    modelValue: {},
    options: {},
    label: {},
    placeholder: { default: "Select an option" },
    optionLabel: { default: "label" },
    optionValue: { default: "value" },
    disabled: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    error: {},
    hint: {},
    filter: { type: Boolean, default: !1 },
    showClear: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: u }) {
    const t = e, o = u, n = w(`select-${Math.random().toString(36).substr(2, 9)}`), c = y({
      get: () => t.modelValue,
      set: (d) => o("update:modelValue", d)
    }), r = y(() => {
      const d = "w-full", m = t.error ? "p-invalid" : "";
      return [d, m].filter(Boolean).join(" ");
    }), f = (d) => {
      o("change", d);
    };
    return (d, m) => (s(), l("div", O, [
      e.label ? (s(), l("label", {
        key: 0,
        for: n.value,
        class: "text-sm font-medium text-gray-700"
      }, [
        B(b(e.label) + " ", 1),
        e.required ? (s(), l("span", R, "*")) : i("", !0)
      ], 8, Q)) : i("", !0),
      P(S(q), {
        id: n.value,
        modelValue: c.value,
        "onUpdate:modelValue": m[0] || (m[0] = (a) => c.value = a),
        options: e.options,
        "option-label": e.optionLabel,
        "option-value": e.optionValue,
        placeholder: e.placeholder,
        disabled: e.disabled,
        filter: e.filter,
        "show-clear": e.showClear,
        class: x(r.value),
        onChange: f
      }, null, 8, ["id", "modelValue", "options", "option-label", "option-value", "placeholder", "disabled", "filter", "show-clear", "class"]),
      e.error ? (s(), l("p", X, b(e.error), 1)) : e.hint ? (s(), l("p", Y, b(e.hint), 1)) : i("", !0)
    ]));
  }
}), te = {
  install(e) {
    e.component("ProButton", j), e.component("ProCard", U), e.component("ProInput", K), e.component("ProSelect", Z);
  }
};
export {
  j as ProButton,
  U as ProCard,
  K as ProInput,
  Z as ProSelect,
  te as ProsyncUIComponents,
  te as default
};
