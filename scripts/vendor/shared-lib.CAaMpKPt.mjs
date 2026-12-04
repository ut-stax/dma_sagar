import { t as e } from "./rolldown-runtime.DKrEzeHb.mjs";
import {
  A as t,
  F as n,
  I as r,
  L as i,
  M as a,
  N as o,
  O as s,
  T as c,
  _ as l,
  b as u,
  c as d,
  l as f,
  o as p,
} from "./react.Dt45FmPL.mjs";
import { T as m, a as h, r as g, t as _ } from "./motion.Dfgx5wwl.mjs";
import {
  B as v,
  C as y,
  M as b,
  N as x,
  O as S,
  S as C,
  T as w,
  V as T,
  at as ee,
  bt as te,
  h as E,
  i as D,
  it as ne,
  k as O,
  mt as k,
  o as A,
  q as j,
  vt as re,
  w as M,
  xt as ie,
} from "./framer.BC525suo.mjs";
var ae,
  N,
  P,
  F = e(() => {
    (p(),
      c(),
      (ae = {
        width: `100%`,
        height: `100%`,
        display: `flex`,
        justifyContent: `center`,
        alignItems: `center`,
      }),
      (N = {
        ...ae,
        borderRadius: 6,
        background: `rgba(149, 149, 149, 0.1)`,
        border: `1px dashed rgba(149, 149, 149, 0.15)`,
        color: `#a5a5a5`,
        flexDirection: `column`,
      }),
      (P = l((e, t) => d(`div`, { style: N, ref: t }))));
  }),
  oe = e(() => {
    F();
  }),
  I,
  L,
  se = e(() => {
    L = (e) => {
      if (!I) {
        let t = e.forwardRef(({ color: t = `currentColor`, size: n = 24, ...r }, i) =>
          e.createElement(
            `svg`,
            {
              ref: i,
              xmlns: `http://www.w3.org/2000/svg`,
              width: n,
              height: n,
              viewBox: `0 0 24 24`,
              fill: `none`,
              stroke: t,
              strokeWidth: `2`,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              ...r,
            },
            e.createElement(`path`, { d: `M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z` }),
            e.createElement(`polyline`, { points: `9 22 9 12 15 12 15 22` })
          )
        );
        ((t.displayName = `Home`), (I = t));
      }
      return I;
    };
  }),
  ce = e(() => {
    (se(), se());
  });
function le(e, t, n = ``, r, i) {
  let a = o(() => {
    if (n == null || n?.length === 0) return null;
    let t = n.toLowerCase().replace(/-|\s/g, ``);
    return i[t] ?? de(e, t);
  }, [r, n]);
  return t ? r : a;
}
var ue,
  de,
  fe = e(() => {
    (c(),
      j(),
      (ue = {
        onClick: { type: A.EventHandler },
        onMouseDown: { type: A.EventHandler },
        onMouseUp: { type: A.EventHandler },
        onMouseEnter: { type: A.EventHandler },
        onMouseLeave: { type: A.EventHandler },
      }),
      (de = (e, t) => e.find((e) => e.toLowerCase().includes(t))));
  });
function R(e) {
  let {
    color: r,
    selectByList: a,
    iconSearch: o,
    iconSelection: c,
    onClick: l,
    onMouseDown: u,
    onMouseUp: f,
    onMouseEnter: p,
    onMouseLeave: m,
    mirrored: h,
  } = e;
  t(!1);
  let g = le(z, a, o, c, he),
    [_, v] = i(g === `Home` ? L(s) : null);
  async function y() {
    let e = !0;
    try {
      let t = await import(`${pe}${g}.js@0.0.29`);
      e && v(t.default(s));
    } catch (t) {
      (console.log(t), e && v(null));
    }
    return () => {
      e = !1;
    };
  }
  n(() => {
    y();
  }, [g]);
  let b = C.current() === C.canvas ? d(P, {}) : null;
  return d(`div`, {
    style: { display: `contents` },
    onClick: l,
    onMouseEnter: p,
    onMouseLeave: m,
    onMouseDown: u,
    onMouseUp: f,
    children: _
      ? d(_, {
          style: { width: `100%`, height: `100%`, transform: h ? `scale(-1, 1)` : void 0 },
          color: r,
        })
      : b,
  });
}
var z,
  pe,
  me,
  he,
  B = e(() => {
    (p(),
      c(),
      j(),
      oe(),
      ce(),
      fe(),
      (z =
        `activity.airplay.alert-circle.alert-octagon.alert-triangle.align-center.align-justify.align-left.align-right.anchor.aperture.archive.arrow-down.arrow-down-circle.arrow-down-left.arrow-down-right.arrow-left.arrow-left-circle.arrow-right.arrow-right-circle.arrow-up.arrow-up-circle.arrow-up-left.arrow-up-right.at-sign.award.bar-chart.bar-chart-2.battery.battery-charging.bell.bell-off.bluetooth.bold.book.book-open.bookmark.box.briefcase.calendar.camera.camera-off.cast.check.check-circle.check-square.chevron-down.chevron-left.chevron-right.chevron-up.chevrons-down.chevrons-left.chevrons-right.chevrons-up.chrome.circle.clipboard.clock.cloud.cloud-drizzle.cloud-lightning.cloud-off.cloud-rain.cloud-snow.code.codepen.codesandbox.coffee.columns.command.compass.copy.corner-down-left.corner-down-right.corner-left-down.corner-left-up.corner-right-down.corner-right-up.corner-up-left.corner-up-right.cpu.credit-card.crop.crosshair.database.delete.disc.divide.divide-circle.divide-square.dollar-sign.download.download-cloud.dribbble.droplet.edit.edit-2.edit-3.external-link.eye.eye-off.facebook.fast-forward.feather.figma.file.file-minus.file-plus.file-text.film.filter.flag.folder.folder-minus.folder-plus.framer.frown.gift.git-branch.git-commit.git-merge.git-pull-request.github.gitlab.globe.grid.hard-drive.hash.headphones.heart.help-circle.hexagon.home.image.inbox.info.instagram.italic.key.layers.layout.life-buoy.link.link-2.linkedin.list.loader.lock.log-in.log-out.mail.map.map-pin.maximize.maximize-2.meh.menu.message-circle.message-square.mic.mic-off.minimize.minimize-2.minus.minus-circle.minus-square.monitor.moon.more-horizontal.more-vertical.mouse-pointer.move.music.navigation.navigation-2.octagon.package.paperclip.pause.pause-circle.pen-tool.percent.phone.phone-call.phone-forwarded.phone-incoming.phone-missed.phone-off.phone-outgoing.pie-chart.play.play-circle.plus.plus-circle.plus-square.pocket.power.printer.radio.refresh-ccw.refresh-cw.repeat.rewind.rotate-ccw.rotate-cw.rss.save.scissors.search.send.server.settings.share.share-2.shield.shield-off.shopping-bag.shopping-cart.shuffle.sidebar.skip-back.skip-forward.slack.slash.sliders.smartphone.smile.speaker.square.star.stop-circle.sun.sunrise.sunset.tablet.tag.target.terminal.thermometer.thumbs-down.thumbs-up.toggle-left.toggle-right.tool.trash.trash-2.trello.trending-down.trending-up.triangle.truck.tv.twitch.twitter.type.umbrella.underline.unlock.upload.upload-cloud.user.user-check.user-minus.user-plus.user-x.users.video.video-off.voicemail.volume.volume-1.volume-2.volume-x.watch.wifi.wifi-off.wind.x.x-circle.x-octagon.x-square.youtube.zap.zap-off.zoom-in.zoom-out`.split(
          `.`
        )),
      (pe = `https://framer.com/m/feather-icons/`),
      (me = z.map((e) => e.charAt(0).toUpperCase() + e.slice(1))),
      (he = z.reduce((e, t) => ((e[t.toLowerCase()] = t), e), {})),
      (R.displayName = `Feather`),
      (R.defaultProps = {
        width: 24,
        height: 24,
        iconSelection: `home`,
        iconSearch: `Home`,
        color: `#66F`,
        selectByList: !0,
        mirrored: !1,
      }),
      O(R, {
        selectByList: {
          type: A.Boolean,
          title: `Select`,
          enabledTitle: `List`,
          disabledTitle: `Search`,
          defaultValue: R.defaultProps.selectByList,
        },
        iconSelection: {
          type: A.Enum,
          options: z,
          optionTitles: me,
          defaultValue: R.defaultProps.iconSelection,
          title: `Name`,
          hidden: ({ selectByList: e }) => !e,
          description: `Find every icon name on the [Feather site](https://feathericons.com/)`,
        },
        iconSearch: {
          type: A.String,
          title: `Name`,
          placeholder: `Menu, Wifi, Box…`,
          hidden: ({ selectByList: e }) => e,
        },
        mirrored: {
          type: A.Boolean,
          enabledTitle: `Yes`,
          disabledTitle: `No`,
          defaultValue: R.defaultProps.mirrored,
        },
        color: { type: A.Color, title: `Color`, defaultValue: R.defaultProps.color },
        ...ue,
      }));
  }),
  V,
  H,
  U,
  ge = e(() => {
    (j(),
      x.loadFonts([
        `FS;General Sans-medium`,
        `FS;General Sans-bold`,
        `FS;General Sans-bold italic`,
        `FS;General Sans-medium italic`,
      ]),
      (V = [
        {
          explicitInter: !0,
          fonts: [
            {
              family: `General Sans`,
              source: `fontshare`,
              style: `normal`,
              url: `../../assets/misc/SB2OEB6IKZPRR6JT4GFJ2TFT6HBB6AZN.woff2`,
              weight: `500`,
            },
            {
              family: `General Sans`,
              source: `fontshare`,
              style: `normal`,
              url: `../../assets/misc/NIQ54PVBBIWVK3PFSOIOUJSXIJ5WTNDP.woff2`,
              weight: `700`,
            },
            {
              family: `General Sans`,
              source: `fontshare`,
              style: `italic`,
              url: `../../assets/misc/HCZ5OQRTYQOAVSHRS6UOFWUZ5CGI6JRO.woff2`,
              weight: `700`,
            },
            {
              family: `General Sans`,
              source: `fontshare`,
              style: `italic`,
              url: `../../assets/misc/H7W54QQR2V6KL5KMDA2PD2KSQRCZHPRE.woff2`,
              weight: `500`,
            },
          ],
        },
      ]),
      (H = [
        `.framer-5BS8D .framer-styles-preset-1k2s06t:not(.rich-text-wrapper), .framer-5BS8D .framer-styles-preset-1k2s06t.rich-text-wrapper p { --framer-font-family: "General Sans", "General Sans Placeholder", sans-serif; --framer-font-family-bold: "General Sans", "General Sans Placeholder", sans-serif; --framer-font-family-bold-italic: "General Sans", "General Sans Placeholder", sans-serif; --framer-font-family-italic: "General Sans", "General Sans Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: 0em; --framer-line-height: 24px; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: #333333; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
      ]),
      (U = `framer-5BS8D`));
  }),
  W,
  G,
  K,
  _e = e(() => {
    (j(),
      x.loadFonts([
        `FS;General Sans-semibold`,
        `FS;General Sans-bold`,
        `FS;General Sans-bold italic`,
        `FS;General Sans-semibold italic`,
      ]),
      (W = [
        {
          explicitInter: !0,
          fonts: [
            {
              family: `General Sans`,
              source: `fontshare`,
              style: `normal`,
              url: `../../assets/misc/3ZLMEXZEQPLTEPMHTQDAUXP5ZZXCZAEN.woff2`,
              weight: `600`,
            },
            {
              family: `General Sans`,
              source: `fontshare`,
              style: `normal`,
              url: `../../assets/misc/NIQ54PVBBIWVK3PFSOIOUJSXIJ5WTNDP.woff2`,
              weight: `700`,
            },
            {
              family: `General Sans`,
              source: `fontshare`,
              style: `italic`,
              url: `../../assets/misc/HCZ5OQRTYQOAVSHRS6UOFWUZ5CGI6JRO.woff2`,
              weight: `700`,
            },
            {
              family: `General Sans`,
              source: `fontshare`,
              style: `italic`,
              url: `../../assets/misc/6FVUUVSLJPCCVHIJND4LQZIT4MFZBXYJ.woff2`,
              weight: `600`,
            },
          ],
        },
      ]),
      (G = [
        `.framer-CvaDL .framer-styles-preset-ee3jw3:not(.rich-text-wrapper), .framer-CvaDL .framer-styles-preset-ee3jw3.rich-text-wrapper p { --framer-font-family: "General Sans", "General Sans Placeholder", sans-serif; --framer-font-family-bold: "General Sans", "General Sans Placeholder", sans-serif; --framer-font-family-bold-italic: "General Sans", "General Sans Placeholder", sans-serif; --framer-font-family-italic: "General Sans", "General Sans Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 600; --framer-letter-spacing: 0em; --framer-line-height: 24px; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-b3069982-89a8-4b09-8494-b9ff6cfd0669, #081646); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
      ]),
      (K = `framer-CvaDL`));
  }),
  ve,
  ye,
  be,
  xe = e(() => {
    (j(),
      x.loadFonts([`FS;General Sans-semibold`, `Inter-Bold`, `Inter-BoldItalic`, `Inter-Italic`]),
      (ve = [
        {
          explicitInter: !0,
          fonts: [
            {
              family: `General Sans`,
              source: `fontshare`,
              style: `normal`,
              url: `../../assets/misc/3ZLMEXZEQPLTEPMHTQDAUXP5ZZXCZAEN.woff2`,
              weight: `600`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `normal`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `normal`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `normal`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/1K3W8DizY3v4emK8Mb08YHxTbs.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `normal`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `normal`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/VgYFWiwsAC5OYxAycRXXvhze58.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `normal`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/DXD0Q7LSl7HEvDzucnyLnGBHM.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `normal`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/GIryZETIX4IFypco5pYZONKhJIo.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/H89BbHkbHDzlxZzxi8uPzTsp90.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/QxmhnWTzLtyjIiZcfaLIJ8EFBXU.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/2A4Xx7CngadFGlVV4xrO06OBHY.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/CfMzU8w2e7tHgF4T4rATMPuWosA.woff2`,
              weight: `400`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/867QObYax8ANsfX4TGEVU9YiCM.woff2`,
              weight: `400`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/Oyn2ZbENFdnW7mt2Lzjk1h9Zb9k.woff2`,
              weight: `400`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/cdAe8hgZ1cMyLu9g005pAW3xMo.woff2`,
              weight: `400`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/DOfvtmE1UplCq161m6Hj8CSQYg.woff2`,
              weight: `400`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/vFzuJY0c65av44uhEKB6vyjFMg.woff2`,
              weight: `400`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/tKtBcDnBMevsEEJKdNGhhkLzYo.woff2`,
              weight: `400`,
            },
          ],
        },
      ]),
      (ye = [
        `.framer-TMFp6 .framer-styles-preset-8o3diz:not(.rich-text-wrapper), .framer-TMFp6 .framer-styles-preset-8o3diz.rich-text-wrapper p { --framer-font-family: "General Sans", "General Sans Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: 0em; --framer-line-height: 24px; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-b3069982-89a8-4b09-8494-b9ff6cfd0669, #081646); --framer-text-decoration: underline; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
      ]),
      (be = `framer-TMFp6`));
  });
function q(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Se,
  Ce,
  we,
  Te,
  Ee,
  De,
  Oe,
  ke,
  Ae,
  je,
  Me,
  J,
  Y,
  Ne = e(() => {
    (p(),
      j(),
      _(),
      c(),
      B(),
      _e(),
      xe(),
      (Se = v(R)),
      (Ce = {
        f6Uhlxrus: { hover: !0 },
        HrhroewMp: { hover: !0 },
        miYqgygGN: { hover: !0 },
        o15J0NLoH: { hover: !0 },
        O1LuljrAD: { hover: !0 },
        orCqKaZ50: { hover: !0 },
        pBNIew5al: { hover: !0 },
        vtsloX8TP: { hover: !0 },
      }),
      (we = [
        `miYqgygGN`,
        `pBNIew5al`,
        `orCqKaZ50`,
        `o15J0NLoH`,
        `f6Uhlxrus`,
        `vtsloX8TP`,
        `O1LuljrAD`,
        `HrhroewMp`,
      ]),
      (Te = `framer-3qE1p`),
      (Ee = {
        f6Uhlxrus: `framer-v-1codj0b`,
        HrhroewMp: `framer-v-1jxt7ga`,
        miYqgygGN: `framer-v-1kbhlz5`,
        o15J0NLoH: `framer-v-8xagx7`,
        O1LuljrAD: `framer-v-1t61j7z`,
        orCqKaZ50: `framer-v-14bqr5f`,
        pBNIew5al: `framer-v-336m18`,
        vtsloX8TP: `framer-v-mubjaq`,
      }),
      (De = { delay: 0, duration: 0.4, ease: [0.44, 0, 0.56, 1], type: `tween` }),
      (Oe = ({ value: e, children: t }) => {
        let n = a(h),
          r = e ?? n.transition,
          i = o(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return d(h.Provider, { value: i, children: t });
      }),
      (ke = m.create(r)),
      (Ae = {
        "Button Nav": `orCqKaZ50`,
        "Download Button": `f6Uhlxrus`,
        "Hero Green": `HrhroewMp`,
        "Hero Red": `vtsloX8TP`,
        "Secondary ": `pBNIew5al`,
        "White Button": `O1LuljrAD`,
        Link: `o15J0NLoH`,
        Primary: `miYqgygGN`,
      }),
      (je = ({
        arrowColor: e,
        arrowHoverColor: t,
        arrowVisible: n,
        backgroundColor: r,
        border: i,
        buttonText: a,
        height: o,
        id: s,
        link: c,
        textColor: l,
        width: u,
        ...d
      }) => ({
        ...d,
        cNQN2FSci: n ?? d.cNQN2FSci,
        FgXuMb2QU:
          e ?? d.FgXuMb2QU ?? `var(--token-b3069982-89a8-4b09-8494-b9ff6cfd0669, rgb(8, 22, 70))`,
        GxZIShJ5l: c ?? d.GxZIShJ5l,
        K2qG8S8Np:
          t ?? d.K2qG8S8Np ?? `var(--token-b3069982-89a8-4b09-8494-b9ff6cfd0669, rgb(8, 22, 70))`,
        KAHnSZI0F:
          r ??
          d.KAHnSZI0F ??
          `var(--token-ce18055f-bbbe-4a53-a731-e618b46c3b0e, rgb(255, 255, 255))`,
        KL8il3rNk: a ?? d.KL8il3rNk ?? `Button`,
        uryPfyK63:
          l ?? d.uryPfyK63 ?? `var(--token-b3069982-89a8-4b09-8494-b9ff6cfd0669, rgb(8, 22, 70))`,
        variant: Ae[d.variant] ?? d.variant ?? `miYqgygGN`,
        vvgdETNyn: i ??
          d.vvgdETNyn ?? {
            borderColor: `var(--token-866b3572-5e63-45f6-bc85-ab2ac7b1afe1, rgb(89, 91, 112)) /* {"name":"Body Small"} */`,
            borderStyle: `solid`,
            borderWidth: 1,
          },
      })),
      (Me = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (J = ie(
        l(function (e, n) {
          let { activeLocale: i, setLocale: a } = k(),
            {
              style: o,
              className: s,
              layoutId: c,
              variant: l,
              KL8il3rNk: p,
              KAHnSZI0F: h,
              cNQN2FSci: _,
              FgXuMb2QU: v,
              GxZIShJ5l: y,
              vvgdETNyn: x,
              uryPfyK63: S,
              K2qG8S8Np: C,
              ...w
            } = je(e),
            {
              baseVariant: T,
              classNames: ne,
              clearLoadingGesture: O,
              gestureHandlers: A,
              gestureVariant: j,
              isLoading: re,
              setGestureState: ie,
              setVariant: ae,
              variants: N,
            } = te({
              cycleOrder: we,
              defaultVariant: `miYqgygGN`,
              enabledGestures: Ce,
              variant: l,
              variantClassNames: Ee,
            }),
            P = Me(e, N),
            F = t(null),
            oe = (e) =>
              [`f6Uhlxrus-hover`, `o15J0NLoH-hover`].includes(j) ||
              [`o15J0NLoH`, `f6Uhlxrus`].includes(T)
                ? !0
                : e,
            I = u(),
            L = [K, be];
          return (
            ee(),
            d(g, {
              id: c ?? I,
              children: d(ke, {
                animate: N,
                initial: !1,
                children: d(Oe, {
                  value: De,
                  children: d(E, {
                    href: y,
                    children: f(m.a, {
                      ...w,
                      ...A,
                      className: `${b(Te, ...L, `framer-1kbhlz5`, s, ne)} framer-1hf9a6b`,
                      "data-framer-name": `Primary`,
                      layoutDependency: P,
                      layoutId: `miYqgygGN`,
                      ref: n ?? F,
                      style: {
                        "--border-bottom-width": `0px`,
                        "--border-color": `rgba(0, 0, 0, 0)`,
                        "--border-left-width": `0px`,
                        "--border-right-width": `0px`,
                        "--border-style": `solid`,
                        "--border-top-width": `0px`,
                        backgroundColor: h,
                        borderBottomLeftRadius: 12,
                        borderBottomRightRadius: 12,
                        borderTopLeftRadius: 12,
                        borderTopRightRadius: 12,
                        ...o,
                      },
                      variants: {
                        "f6Uhlxrus-hover": {
                          backgroundColor: `var(--token-b3069982-89a8-4b09-8494-b9ff6cfd0669, rgb(8, 22, 70))`,
                        },
                        "HrhroewMp-hover": { backgroundColor: `rgb(3, 156, 77)` },
                        "miYqgygGN-hover": { backgroundColor: `rgb(253, 89, 89)` },
                        "o15J0NLoH-hover": {
                          backgroundColor: `rgba(0, 0, 0, 0)`,
                          borderBottomLeftRadius: 0,
                          borderBottomRightRadius: 0,
                          borderTopLeftRadius: 0,
                          borderTopRightRadius: 0,
                        },
                        "O1LuljrAD-hover": {
                          "--border-bottom-width": `1px`,
                          "--border-color": `var(--token-b3069982-89a8-4b09-8494-b9ff6cfd0669, rgb(8, 22, 70))`,
                          "--border-left-width": `1px`,
                          "--border-right-width": `1px`,
                          "--border-style": `solid`,
                          "--border-top-width": `1px`,
                          backgroundColor: `rgba(255, 255, 255, 0)`,
                        },
                        "orCqKaZ50-hover": { backgroundColor: `rgb(255, 255, 255)` },
                        "pBNIew5al-hover": {
                          backgroundColor: `var(--token-ce18055f-bbbe-4a53-a731-e618b46c3b0e, rgb(255, 255, 255))`,
                        },
                        "vtsloX8TP-hover": { backgroundColor: `rgb(255, 84, 84)` },
                        f6Uhlxrus: {
                          "--border-bottom-width": `1px`,
                          "--border-color": `var(--token-b3069982-89a8-4b09-8494-b9ff6cfd0669, rgb(8, 22, 70))`,
                          "--border-left-width": `1px`,
                          "--border-right-width": `1px`,
                          "--border-style": `solid`,
                          "--border-top-width": `1px`,
                        },
                        HrhroewMp: {
                          backgroundColor: `var(--token-79291dd2-1190-43c1-89c1-42f3d3b2860a, rgb(0, 186, 89))`,
                        },
                        o15J0NLoH: {
                          backgroundColor: `rgba(0, 0, 0, 0)`,
                          borderBottomLeftRadius: 0,
                          borderBottomRightRadius: 0,
                          borderTopLeftRadius: 0,
                          borderTopRightRadius: 0,
                        },
                        orCqKaZ50: {
                          "--border-bottom-width": `1px`,
                          "--border-color": `var(--token-866b3572-5e63-45f6-bc85-ab2ac7b1afe1, rgb(89, 91, 112))`,
                          "--border-left-width": `1px`,
                          "--border-right-width": `1px`,
                          "--border-style": `solid`,
                          "--border-top-width": `1px`,
                          backgroundColor: `rgba(255, 255, 255, 0)`,
                        },
                        pBNIew5al: {
                          "--border-bottom-width": `${x.borderBottomWidth ?? x.borderWidth}px`,
                          "--border-color": x.borderColor,
                          "--border-left-width": `${x.borderLeftWidth ?? x.borderWidth}px`,
                          "--border-right-width": `${x.borderRightWidth ?? x.borderWidth}px`,
                          "--border-style": x.borderStyle,
                          "--border-top-width": `${x.borderTopWidth ?? x.borderWidth}px`,
                          backgroundColor: `rgba(255, 255, 255, 0)`,
                        },
                        vtsloX8TP: {
                          backgroundColor: `var(--token-fbb687f5-36a6-434d-ba90-5015fee6487b, rgb(255, 100, 100))`,
                        },
                      },
                      ...q(
                        {
                          "f6Uhlxrus-hover": { "data-framer-name": void 0 },
                          "HrhroewMp-hover": { "data-framer-name": void 0 },
                          "miYqgygGN-hover": { "data-framer-name": void 0 },
                          "o15J0NLoH-hover": { "data-framer-name": void 0 },
                          "O1LuljrAD-hover": { "data-border": !0, "data-framer-name": void 0 },
                          "orCqKaZ50-hover": { "data-framer-name": void 0 },
                          "pBNIew5al-hover": { "data-framer-name": void 0 },
                          "vtsloX8TP-hover": { "data-framer-name": void 0 },
                          f6Uhlxrus: { "data-border": !0, "data-framer-name": `Download Button` },
                          HrhroewMp: { "data-framer-name": `Hero Green` },
                          o15J0NLoH: { "data-framer-name": `Link` },
                          O1LuljrAD: { "data-framer-name": `White Button` },
                          orCqKaZ50: { "data-border": !0, "data-framer-name": `Button Nav` },
                          pBNIew5al: { "data-border": !0, "data-framer-name": `Secondary ` },
                          vtsloX8TP: { "data-framer-name": `Hero Red` },
                        },
                        T,
                        j
                      ),
                      children: [
                        d(M, {
                          __fromCanvasComponent: !0,
                          children: d(r, {
                            children: d(m.p, {
                              className: `framer-styles-preset-ee3jw3`,
                              "data-styles-preset": `d2_XrBlDp`,
                              style: {
                                "--framer-text-color": `var(--extracted-r6o4lv, var(--variable-reference-uryPfyK63-rNlYn_Jv1))`,
                              },
                              children: `Button`,
                            }),
                          }),
                          className: `framer-oof4xq`,
                          fonts: [`Inter`],
                          layoutDependency: P,
                          layoutId: `O415KsPEo`,
                          style: {
                            "--extracted-r6o4lv": `var(--variable-reference-uryPfyK63-rNlYn_Jv1)`,
                            "--framer-link-text-color": `rgb(0, 153, 255)`,
                            "--framer-link-text-decoration": `underline`,
                            "--variable-reference-uryPfyK63-rNlYn_Jv1": S,
                          },
                          text: p,
                          variants: {
                            "f6Uhlxrus-hover": {
                              "--extracted-r6o4lv": `var(--token-ce18055f-bbbe-4a53-a731-e618b46c3b0e, rgb(255, 255, 255))`,
                            },
                            "miYqgygGN-hover": {
                              "--extracted-r6o4lv": `var(--token-ce18055f-bbbe-4a53-a731-e618b46c3b0e, rgb(255, 255, 255))`,
                            },
                            "o15J0NLoH-hover": {
                              "--extracted-r6o4lv": `var(--token-b3069982-89a8-4b09-8494-b9ff6cfd0669, rgb(8, 22, 70))`,
                            },
                            "pBNIew5al-hover": {
                              "--extracted-r6o4lv": `var(--token-b3069982-89a8-4b09-8494-b9ff6cfd0669, rgb(8, 22, 70))`,
                            },
                            HrhroewMp: {
                              "--extracted-r6o4lv": `var(--token-ce18055f-bbbe-4a53-a731-e618b46c3b0e, rgb(255, 255, 255))`,
                            },
                            orCqKaZ50: {
                              "--extracted-r6o4lv": `var(--token-788f6179-055e-461e-aa99-ada78aaa1519, rgb(51, 55, 91))`,
                            },
                            vtsloX8TP: {
                              "--extracted-r6o4lv": `var(--token-ce18055f-bbbe-4a53-a731-e618b46c3b0e, rgb(255, 255, 255))`,
                            },
                          },
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                          ...q(
                            {
                              "f6Uhlxrus-hover": {
                                children: d(r, {
                                  children: d(m.p, {
                                    className: `framer-styles-preset-ee3jw3`,
                                    "data-styles-preset": `d2_XrBlDp`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-ce18055f-bbbe-4a53-a731-e618b46c3b0e, rgb(255, 255, 255)))`,
                                    },
                                    children: `Download`,
                                  }),
                                }),
                              },
                              "miYqgygGN-hover": {
                                children: d(r, {
                                  children: d(m.p, {
                                    className: `framer-styles-preset-ee3jw3`,
                                    "data-styles-preset": `d2_XrBlDp`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-ce18055f-bbbe-4a53-a731-e618b46c3b0e, rgb(255, 255, 255)))`,
                                    },
                                    children: `Button`,
                                  }),
                                }),
                              },
                              "o15J0NLoH-hover": {
                                children: d(r, {
                                  children: d(m.p, {
                                    className: `framer-styles-preset-8o3diz`,
                                    "data-styles-preset": `ZZdEmsCp3`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-b3069982-89a8-4b09-8494-b9ff6cfd0669, rgb(8, 22, 70)))`,
                                    },
                                    children: `Button`,
                                  }),
                                }),
                              },
                              "pBNIew5al-hover": {
                                children: d(r, {
                                  children: d(m.p, {
                                    className: `framer-styles-preset-ee3jw3`,
                                    "data-styles-preset": `d2_XrBlDp`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-b3069982-89a8-4b09-8494-b9ff6cfd0669, rgb(8, 22, 70)))`,
                                    },
                                    children: `Button`,
                                  }),
                                }),
                              },
                              f6Uhlxrus: {
                                children: d(r, {
                                  children: d(m.p, {
                                    className: `framer-styles-preset-ee3jw3`,
                                    "data-styles-preset": `d2_XrBlDp`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--variable-reference-uryPfyK63-rNlYn_Jv1))`,
                                    },
                                    children: `Download`,
                                  }),
                                }),
                              },
                              HrhroewMp: {
                                children: d(r, {
                                  children: d(m.p, {
                                    className: `framer-styles-preset-ee3jw3`,
                                    "data-styles-preset": `d2_XrBlDp`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-ce18055f-bbbe-4a53-a731-e618b46c3b0e, rgb(255, 255, 255)))`,
                                    },
                                    children: `Button`,
                                  }),
                                }),
                              },
                              o15J0NLoH: {
                                children: d(r, {
                                  children: d(m.p, {
                                    className: `framer-styles-preset-ee3jw3`,
                                    "data-styles-preset": `d2_XrBlDp`,
                                    children: `Button`,
                                  }),
                                }),
                              },
                              orCqKaZ50: {
                                children: d(r, {
                                  children: d(m.p, {
                                    className: `framer-styles-preset-ee3jw3`,
                                    "data-styles-preset": `d2_XrBlDp`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-788f6179-055e-461e-aa99-ada78aaa1519, rgb(51, 55, 91)))`,
                                    },
                                    children: `Button`,
                                  }),
                                }),
                              },
                              vtsloX8TP: {
                                children: d(r, {
                                  children: d(m.p, {
                                    className: `framer-styles-preset-ee3jw3`,
                                    "data-styles-preset": `d2_XrBlDp`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-ce18055f-bbbe-4a53-a731-e618b46c3b0e, rgb(255, 255, 255)))`,
                                    },
                                    children: `Button`,
                                  }),
                                }),
                              },
                            },
                            T,
                            j
                          ),
                        }),
                        oe(_) &&
                          d(D, {
                            children: d(m.div, {
                              className: `framer-1lg9yj-container`,
                              layoutDependency: P,
                              layoutId: `p3ps6yXrS-container`,
                              children: d(R, {
                                color: v,
                                height: `100%`,
                                iconSearch: `Home`,
                                iconSelection: `chevron-right`,
                                id: `p3ps6yXrS`,
                                layoutId: `p3ps6yXrS`,
                                mirrored: !1,
                                selectByList: !0,
                                style: { height: `100%`, width: `100%` },
                                width: `100%`,
                                ...q(
                                  {
                                    "f6Uhlxrus-hover": {
                                      color: `var(--token-ce18055f-bbbe-4a53-a731-e618b46c3b0e, rgb(255, 255, 255))`,
                                    },
                                    "o15J0NLoH-hover": { color: C },
                                    "pBNIew5al-hover": { color: C },
                                    f6Uhlxrus: { iconSelection: `download` },
                                  },
                                  T,
                                  j
                                ),
                              }),
                            }),
                          }),
                      ],
                    }),
                  }),
                }),
              }),
            })
          );
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-3qE1p.framer-1hf9a6b, .framer-3qE1p .framer-1hf9a6b { display: block; }`,
          `.framer-3qE1p.framer-1kbhlz5 { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 2px; height: min-content; justify-content: center; overflow: hidden; padding: 16px 32px 16px 32px; position: relative; text-decoration: none; width: min-content; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-3qE1p .framer-oof4xq { -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre; width: auto; }`,
          `.framer-3qE1p .framer-1lg9yj-container { flex: none; height: 18px; position: relative; width: 18px; }`,
          `@supports (background: -webkit-named-image(i)) and (not (font-palette:dark)) { .framer-3qE1p.framer-1kbhlz5 { gap: 0px; } .framer-3qE1p.framer-1kbhlz5 > * { margin: 0px; margin-left: calc(2px / 2); margin-right: calc(2px / 2); } .framer-3qE1p.framer-1kbhlz5 > :first-child { margin-left: 0px; } .framer-3qE1p.framer-1kbhlz5 > :last-child { margin-right: 0px; } }`,
          `.framer-3qE1p.framer-v-336m18 .framer-oof4xq { order: 0; }`,
          `.framer-3qE1p.framer-v-336m18 .framer-1lg9yj-container { order: 1; z-index: 1; }`,
          `.framer-3qE1p.framer-v-14bqr5f.framer-1kbhlz5 { padding: 12px 32px 12px 32px; }`,
          `.framer-3qE1p.framer-v-8xagx7.framer-1kbhlz5 { padding: 0px; }`,
          `.framer-3qE1p.framer-v-8xagx7 .framer-oof4xq { cursor: pointer; }`,
          `.framer-3qE1p.framer-v-1codj0b.framer-1kbhlz5 { gap: 5px; padding: 12px 24px 12px 24px; }`,
          `@supports (background: -webkit-named-image(i)) and (not (font-palette:dark)) { .framer-3qE1p.framer-v-1codj0b.framer-1kbhlz5 { gap: 0px; } .framer-3qE1p.framer-v-1codj0b.framer-1kbhlz5 > * { margin: 0px; margin-left: calc(5px / 2); margin-right: calc(5px / 2); } .framer-3qE1p.framer-v-1codj0b.framer-1kbhlz5 > :first-child { margin-left: 0px; } .framer-3qE1p.framer-v-1codj0b.framer-1kbhlz5 > :last-child { margin-right: 0px; } }`,
          ...G,
          ...ye,
          `.framer-3qE1p[data-border="true"]::after, .framer-3qE1p [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; pointer-events: none; }`,
        ],
        `framer-3qE1p`
      )),
      (Y = J),
      (J.displayName = `Button`),
      (J.defaultProps = { height: 56, width: 116 }),
      O(J, {
        variant: {
          options: [
            `miYqgygGN`,
            `pBNIew5al`,
            `orCqKaZ50`,
            `o15J0NLoH`,
            `f6Uhlxrus`,
            `vtsloX8TP`,
            `O1LuljrAD`,
            `HrhroewMp`,
          ],
          optionTitles: [
            `Primary`,
            `Secondary `,
            `Button Nav`,
            `Link`,
            `Download Button`,
            `Hero Red`,
            `White Button`,
            `Hero Green`,
          ],
          title: `Variant`,
          type: A.Enum,
        },
        KL8il3rNk: {
          defaultValue: `Button`,
          displayTextArea: !1,
          title: `Button Text`,
          type: A.String,
        },
        KAHnSZI0F: {
          defaultValue: `var(--token-ce18055f-bbbe-4a53-a731-e618b46c3b0e, rgb(255, 255, 255)) /* {"name":"White"} */`,
          title: `Background Color`,
          type: A.Color,
        },
        cNQN2FSci: { defaultValue: !1, title: `Arrow Visible`, type: A.Boolean },
        FgXuMb2QU: {
          defaultValue: `var(--token-b3069982-89a8-4b09-8494-b9ff6cfd0669, rgb(8, 22, 70)) /* {"name":"Text Blue"} */`,
          title: `Arrow Color`,
          type: A.Color,
        },
        GxZIShJ5l: { title: `Link`, type: A.Link },
        vvgdETNyn: {
          defaultValue: {
            borderColor: `var(--token-866b3572-5e63-45f6-bc85-ab2ac7b1afe1, rgb(89, 91, 112)) /* {"name":"Body Small"} */`,
            borderStyle: `solid`,
            borderWidth: 1,
          },
          title: `Border`,
          type: A.Border,
        },
        uryPfyK63: {
          defaultValue: `var(--token-b3069982-89a8-4b09-8494-b9ff6cfd0669, rgb(8, 22, 70)) /* {"name":"Text Blue"} */`,
          title: `Text Color`,
          type: A.Color,
        },
        K2qG8S8Np: {
          defaultValue: `var(--token-b3069982-89a8-4b09-8494-b9ff6cfd0669, rgb(8, 22, 70)) /* {"name":"Text Blue"} */`,
          title: `Arrow Hover Color`,
          type: A.Color,
        },
      }),
      S(
        J,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                family: `Inter`,
                source: `framer`,
                style: `normal`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                family: `Inter`,
                source: `framer`,
                style: `normal`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                family: `Inter`,
                source: `framer`,
                style: `normal`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                family: `Inter`,
                source: `framer`,
                style: `normal`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                family: `Inter`,
                source: `framer`,
                style: `normal`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                family: `Inter`,
                source: `framer`,
                style: `normal`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/vQyevYAyHtARFwPqUzQGpnDs.woff2`,
                weight: `400`,
              },
              {
                family: `Inter`,
                source: `framer`,
                style: `normal`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...Se,
          ...T(W),
          ...T(ve),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }),
  Pe,
  Fe,
  Ie,
  Le = e(() => {
    (j(),
      x.loadFonts([`Inter`, `Inter-Bold`, `Inter-BoldItalic`, `Inter-Italic`]),
      (Pe = [
        {
          explicitInter: !0,
          fonts: [
            {
              family: `Inter`,
              source: `framer`,
              style: `normal`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
              weight: `400`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `normal`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
              weight: `400`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `normal`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
              weight: `400`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `normal`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
              weight: `400`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `normal`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
              weight: `400`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `normal`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/vQyevYAyHtARFwPqUzQGpnDs.woff2`,
              weight: `400`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `normal`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/b6Y37FthZeALduNqHicBT6FutY.woff2`,
              weight: `400`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `normal`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `normal`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `normal`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/1K3W8DizY3v4emK8Mb08YHxTbs.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `normal`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `normal`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/VgYFWiwsAC5OYxAycRXXvhze58.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `normal`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/DXD0Q7LSl7HEvDzucnyLnGBHM.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `normal`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/GIryZETIX4IFypco5pYZONKhJIo.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/H89BbHkbHDzlxZzxi8uPzTsp90.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/QxmhnWTzLtyjIiZcfaLIJ8EFBXU.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/2A4Xx7CngadFGlVV4xrO06OBHY.woff2`,
              weight: `700`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/CfMzU8w2e7tHgF4T4rATMPuWosA.woff2`,
              weight: `400`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/867QObYax8ANsfX4TGEVU9YiCM.woff2`,
              weight: `400`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/Oyn2ZbENFdnW7mt2Lzjk1h9Zb9k.woff2`,
              weight: `400`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/cdAe8hgZ1cMyLu9g005pAW3xMo.woff2`,
              weight: `400`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/DOfvtmE1UplCq161m6Hj8CSQYg.woff2`,
              weight: `400`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/vFzuJY0c65av44uhEKB6vyjFMg.woff2`,
              weight: `400`,
            },
            {
              family: `Inter`,
              source: `framer`,
              style: `italic`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/tKtBcDnBMevsEEJKdNGhhkLzYo.woff2`,
              weight: `400`,
            },
          ],
        },
      ]),
      (Fe = [
        `.framer-uWzCz .framer-styles-preset-ls868s:not(.rich-text-wrapper), .framer-uWzCz .framer-styles-preset-ls868s.rich-text-wrapper p { --framer-font-family: "Inter", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 24px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: 0em; --framer-line-height: 32px; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-866b3572-5e63-45f6-bc85-ab2ac7b1afe1, #595b70); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
      ]),
      (Ie = `framer-uWzCz`));
  });
function Re(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var ze,
  Be,
  Ve,
  He,
  Ue,
  We,
  Ge,
  Ke,
  qe,
  Je,
  X,
  Z,
  Ye = e(() => {
    (p(),
      j(),
      _(),
      c(),
      Le(),
      ge(),
      (ze = { gAMWhHN00: { hover: !0 } }),
      (Be = [`gAMWhHN00`, `ENu86T30n`]),
      (Ve = `framer-1Bnab`),
      (He = { ENu86T30n: `framer-v-1egiqg8`, gAMWhHN00: `framer-v-yxaa9i` }),
      (Ue = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (We = ({ value: e, children: t }) => {
        let n = a(h),
          r = e ?? n.transition,
          i = o(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return d(h.Provider, { value: i, children: t });
      }),
      (Ge = { Desktop: `gAMWhHN00`, Phone: `ENu86T30n` }),
      (Ke = m.create(r)),
      (qe = ({ height: e, id: t, link: n, title: r, width: i, ...a }) => ({
        ...a,
        a93xq9guq: r ?? a.a93xq9guq ?? `About Us`,
        variant: Ge[a.variant] ?? a.variant ?? `gAMWhHN00`,
        YTMF_SHMP: n ?? a.YTMF_SHMP,
      })),
      (Je = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (X = ie(
        l(function (e, n) {
          let i = t(null),
            a = n ?? i,
            o = u(),
            { activeLocale: s, setLocale: c } = k();
          ee();
          let {
              style: l,
              className: f,
              layoutId: p,
              variant: h,
              a93xq9guq: _,
              YTMF_SHMP: v,
              ...y
            } = qe(e),
            {
              baseVariant: x,
              classNames: S,
              clearLoadingGesture: C,
              gestureHandlers: w,
              gestureVariant: T,
              isLoading: D,
              setGestureState: ne,
              setVariant: O,
              variants: A,
            } = te({
              cycleOrder: Be,
              defaultVariant: `gAMWhHN00`,
              enabledGestures: ze,
              ref: a,
              variant: h,
              variantClassNames: He,
            }),
            j = Je(e, A),
            re = b(Ve, U, Ie);
          return d(g, {
            id: p ?? o,
            children: d(Ke, {
              animate: A,
              initial: !1,
              children: d(We, {
                value: Ue,
                children: d(E, {
                  href: v,
                  motionChild: !0,
                  nodeId: `gAMWhHN00`,
                  scopeId: `UcBZ487TH`,
                  children: d(m.a, {
                    ...y,
                    ...w,
                    className: `${b(re, `framer-yxaa9i`, f, S)} framer-d3xhqn`,
                    "data-framer-name": `Desktop`,
                    layoutDependency: j,
                    layoutId: `gAMWhHN00`,
                    ref: a,
                    style: { ...l },
                    ...Re(
                      {
                        "gAMWhHN00-hover": { "data-framer-name": void 0 },
                        ENu86T30n: { "data-framer-name": `Phone` },
                      },
                      x,
                      T
                    ),
                    children: d(M, {
                      __fromCanvasComponent: !0,
                      children: d(r, {
                        children: d(m.p, {
                          className: `framer-styles-preset-1k2s06t`,
                          "data-styles-preset": `uXoMYZPg0`,
                          children: `About Us`,
                        }),
                      }),
                      className: `framer-1trqth1`,
                      fonts: [`Inter`],
                      layoutDependency: j,
                      layoutId: `eaKj_xnJ7`,
                      style: {
                        "--framer-link-text-color": `rgb(0, 153, 255)`,
                        "--framer-link-text-decoration": `underline`,
                      },
                      text: _,
                      variants: {
                        "gAMWhHN00-hover": {
                          "--extracted-r6o4lv": `var(--token-fbb687f5-36a6-434d-ba90-5015fee6487b, rgb(255, 100, 100))`,
                        },
                      },
                      verticalAlignment: `top`,
                      withExternalLayout: !0,
                      ...Re(
                        {
                          "gAMWhHN00-hover": {
                            children: d(r, {
                              children: d(m.p, {
                                className: `framer-styles-preset-1k2s06t`,
                                "data-styles-preset": `uXoMYZPg0`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-fbb687f5-36a6-434d-ba90-5015fee6487b, rgb(255, 100, 100)))`,
                                },
                                children: `About Us`,
                              }),
                            }),
                          },
                          ENu86T30n: {
                            children: d(r, {
                              children: d(m.p, {
                                className: `framer-styles-preset-ls868s`,
                                "data-styles-preset": `BkESJ3Zef`,
                                children: `About Us`,
                              }),
                            }),
                          },
                        },
                        x,
                        T
                      ),
                    }),
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-1Bnab.framer-d3xhqn, .framer-1Bnab .framer-d3xhqn { display: block; }`,
          `.framer-1Bnab.framer-yxaa9i { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; text-decoration: none; width: min-content; }`,
          `.framer-1Bnab .framer-1trqth1 { -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre; width: auto; }`,
          `.framer-1Bnab.framer-v-1egiqg8.framer-yxaa9i { cursor: unset; justify-content: flex-start; overflow: visible; }`,
          ...H,
          ...Fe,
        ],
        `framer-1Bnab`
      )),
      (Z = X),
      (X.displayName = `Header Nav Link`),
      (X.defaultProps = { height: 24, width: 69 }),
      O(X, {
        variant: {
          options: [`gAMWhHN00`, `ENu86T30n`],
          optionTitles: [`Desktop`, `Phone`],
          title: `Variant`,
          type: A.Enum,
        },
        a93xq9guq: {
          defaultValue: `About Us`,
          displayTextArea: !1,
          title: `Title`,
          type: A.String,
        },
        ona93xq9guqChange: { changes: `a93xq9guq`, type: A.ChangeHandler },
        YTMF_SHMP: { title: `Link`, type: A.Link },
      }),
      S(
        X,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...T(V),
          ...T(Pe),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function Q(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Xe,
  Ze,
  Qe,
  $e,
  et,
  tt,
  nt,
  rt,
  it,
  at,
  ot,
  st,
  $,
  ct,
  lt = e(() => {
    (p(),
      j(),
      _(),
      c(),
      B(),
      Ne(),
      Ye(),
      (Xe = v(R)),
      (Ze = v(Z)),
      (Qe = v(Y)),
      ($e = [`J3cc1GwBt`, `DORIw4IdI`, `JTqJn8ATZ`, `O97_FvvIo`, `SSfGb89Px`, `mfORawNXG`]),
      (et = `framer-8315z`),
      (tt = {
        DORIw4IdI: `framer-v-wdelvt`,
        J3cc1GwBt: `framer-v-epvch`,
        JTqJn8ATZ: `framer-v-3fkcq2`,
        mfORawNXG: `framer-v-1a8ygpt`,
        O97_FvvIo: `framer-v-ac3vz3`,
        SSfGb89Px: `framer-v-1imvklv`,
      }),
      (nt = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (rt = ({ value: e, children: t }) => {
        let n = a(h),
          r = e ?? n.transition,
          i = o(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return d(h.Provider, { value: i, children: t });
      }),
      (it = m(r)),
      (at = {
        "Desktop Scroll": `O97_FvvIo`,
        "Laptop Scroll": `mfORawNXG`,
        "Phone Close": `DORIw4IdI`,
        "Phone Open": `JTqJn8ATZ`,
        Desktop: `J3cc1GwBt`,
        Laptop: `SSfGb89Px`,
      }),
      (ot = ({ background: e, height: t, id: n, width: r, ...i }) => ({
        ...i,
        C638fPeBN:
          e ??
          i.C638fPeBN ??
          `var(--token-6a7314fd-fc42-4b6f-a276-ad0adb001906, rgb(251, 249, 240))`,
        variant: at[i.variant] ?? i.variant ?? `J3cc1GwBt`,
      })),
      (st = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      ($ = ie(
        l(function (e, n) {
          let { activeLocale: r, setLocale: i } = k(),
            { style: a, className: o, layoutId: s, variant: c, C638fPeBN: l, ...p } = ot(e),
            {
              baseVariant: h,
              classNames: _,
              clearLoadingGesture: v,
              gestureHandlers: x,
              gestureVariant: S,
              isLoading: C,
              setGestureState: T,
              setVariant: O,
              variants: A,
            } = te({
              cycleOrder: $e,
              defaultVariant: `J3cc1GwBt`,
              variant: c,
              variantClassNames: tt,
            }),
            j = st(e, A),
            { activeVariantCallback: M, delay: ie } = ne(h),
            ae = M(async (...e) => {
              O(`JTqJn8ATZ`);
            }),
            N = M(async (...e) => {
              O(`DORIw4IdI`);
            }),
            P = t(null),
            F = () => !![`DORIw4IdI`, `JTqJn8ATZ`].includes(h);
          re();
          let oe = u(),
            I = [],
            L = ee();
          return d(g, {
            id: s ?? oe,
            children: d(it, {
              animate: A,
              initial: !1,
              children: d(rt, {
                value: nt,
                children: d(m.nav, {
                  ...p,
                  ...x,
                  className: b(et, ...I, `framer-epvch`, o, _),
                  "data-framer-name": `Desktop`,
                  layoutDependency: j,
                  layoutId: `J3cc1GwBt`,
                  ref: n ?? P,
                  style: { backgroundColor: `rgba(0, 0, 0, 0)`, ...a },
                  variants: {
                    DORIw4IdI: { backgroundColor: l },
                    JTqJn8ATZ: { backgroundColor: l },
                    O97_FvvIo: {
                      backgroundColor: `var(--token-6a7314fd-fc42-4b6f-a276-ad0adb001906, rgb(251, 249, 240))`,
                    },
                    SSfGb89Px: { backgroundColor: l },
                  },
                  ...Q(
                    {
                      DORIw4IdI: { "data-framer-name": `Phone Close` },
                      JTqJn8ATZ: { "data-framer-name": `Phone Open` },
                      mfORawNXG: { "data-framer-name": `Laptop Scroll` },
                      O97_FvvIo: { "data-framer-name": `Desktop Scroll` },
                      SSfGb89Px: { "data-framer-name": `Laptop` },
                    },
                    h,
                    S
                  ),
                  children: f(m.div, {
                    className: `framer-1kmavi`,
                    "data-framer-name": `Limit`,
                    layoutDependency: j,
                    layoutId: `VbJZ8dkxJ`,
                    children: [
                      f(m.div, {
                        className: `framer-13iyn47`,
                        "data-framer-name": `Logo & Menu`,
                        layoutDependency: j,
                        layoutId: `Mh3DviwPz`,
                        children: [
                          F() &&
                            d(D, {
                              children: d(m.div, {
                                className: `framer-1bes2uj-container`,
                                layoutDependency: j,
                                layoutId: `ihNOYDjqg-container`,
                                children: d(R, {
                                  color: `var(--token-b3069982-89a8-4b09-8494-b9ff6cfd0669, rgb(8, 22, 70))`,
                                  height: `100%`,
                                  iconSearch: `Home`,
                                  iconSelection: `menu`,
                                  id: `ihNOYDjqg`,
                                  layoutId: `ihNOYDjqg`,
                                  mirrored: !1,
                                  selectByList: !0,
                                  style: { height: `100%`, width: `100%` },
                                  width: `100%`,
                                  ...Q(
                                    {
                                      DORIw4IdI: { onClick: ae },
                                      JTqJn8ATZ: { iconSelection: `x`, onClick: N },
                                    },
                                    h,
                                    S
                                  ),
                                }),
                              }),
                            }),
                          d(E, {
                            href: { webPageId: `augiA20Il` },
                            children: f(m.a, {
                              className: `framer-cgggxx framer-m0itgv`,
                              "data-framer-name": `Logo`,
                              layoutDependency: j,
                              layoutId: `nVgrWXHfD`,
                              style: { display: `inline-flex`, alignItems: `center`, gap: `10px`, textDecoration: `none`, width: `auto`, height: `auto`, flexShrink: 0 },
                              children: [
                                d(`img`, {
                                  src: `/assets/images/dma/dma-logo.png`,
                                  alt: `Deepak Memorial Academy`,
                                  style: { height: `38px`, width: `auto`, objectFit: `contain`, display: `block`, borderRadius: `6px`, backgroundColor: `#ffffff`, padding: `2px` },
                                }),
                                d(`span`, {
                                  style: { fontFamily: `Inter, "General Sans", sans-serif`, fontWeight: 700, fontSize: `16px`, color: `#081646`, whiteSpace: `nowrap`, letterSpacing: `-0.01em` },
                                  children: `Deepak Memorial Academy`,
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                      f(m.div, {
                        className: `framer-1m55s7i`,
                        "data-framer-name": `Link Wrapper`,
                        layoutDependency: j,
                        layoutId: `AJS9WbrTG`,
                        style: { opacity: 1 },
                        variants: { DORIw4IdI: { opacity: 0 } },
                        children: [
                          d(y, {
                            links: [
                              { href: { webPageId: `v2uuz1nyn` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `v2uuz1nyn` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `v2uuz1nyn` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `v2uuz1nyn` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `v2uuz1nyn` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `v2uuz1nyn` }, implicitPathVariables: void 0 },
                            ],
                            children: (e) =>
                              d(D, {
                                height: 24,
                                y: (L?.y || 0) + (14 + ((L?.height || 76) - 28 - 56) / 2) + 16 + 0,
                                ...Q(
                                  {
                                    DORIw4IdI: {
                                      width: `min(max(${L?.width || `100vw`} - 40px, 1px), 1440px)`,
                                      y: (L?.y || 0) + 14 + 0 + 60 + 0 + 0,
                                    },
                                    JTqJn8ATZ: {
                                      width: `min(max(${L?.width || `100vw`} - 40px, 1px), 1440px)`,
                                      y: (L?.y || 0) + 14 + 0 + 60 + 0 + 0,
                                    },
                                  },
                                  h,
                                  S
                                ),
                                children: d(m.div, {
                                  className: `framer-939h5q-container`,
                                  layoutDependency: j,
                                  layoutId: `esjddhPf6-container`,
                                  children: d(Z, {
                                    a93xq9guq: `About Us`,
                                    height: `100%`,
                                    id: `esjddhPf6`,
                                    layoutId: `esjddhPf6`,
                                    variant: `gAMWhHN00`,
                                    width: `100%`,
                                    YTMF_SHMP: e[0],
                                    ...Q(
                                      {
                                        DORIw4IdI: {
                                          style: { width: `100%` },
                                          variant: `ENu86T30n`,
                                          YTMF_SHMP: e[1],
                                        },
                                        JTqJn8ATZ: {
                                          style: { width: `100%` },
                                          variant: `ENu86T30n`,
                                          YTMF_SHMP: e[2],
                                        },
                                        mfORawNXG: { YTMF_SHMP: e[5] },
                                        O97_FvvIo: { YTMF_SHMP: e[3] },
                                        SSfGb89Px: { YTMF_SHMP: e[4] },
                                      },
                                      h,
                                      S
                                    ),
                                  }),
                                }),
                              }),
                          }),
                          d(y, {
                            links: [
                              { href: { webPageId: `TiACQr3gv` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `TiACQr3gv` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `TiACQr3gv` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `TiACQr3gv` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `TiACQr3gv` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `TiACQr3gv` }, implicitPathVariables: void 0 },
                            ],
                            children: (e) =>
                              d(D, {
                                height: 24,
                                y: (L?.y || 0) + (14 + ((L?.height || 76) - 28 - 56) / 2) + 16 + 0,
                                ...Q(
                                  {
                                    DORIw4IdI: {
                                      width: `min(max(${L?.width || `100vw`} - 40px, 1px), 1440px)`,
                                      y: (L?.y || 0) + 14 + 0 + 60 + 0 + 54,
                                    },
                                    JTqJn8ATZ: {
                                      width: `min(max(${L?.width || `100vw`} - 40px, 1px), 1440px)`,
                                      y: (L?.y || 0) + 14 + 0 + 60 + 0 + 54,
                                    },
                                  },
                                  h,
                                  S
                                ),
                                children: d(m.div, {
                                  className: `framer-jvqzif-container`,
                                  layoutDependency: j,
                                  layoutId: `J_rbCuKn5-container`,
                                  children: d(Z, {
                                    a93xq9guq: `Programs`,
                                    height: `100%`,
                                    id: `J_rbCuKn5`,
                                    layoutId: `J_rbCuKn5`,
                                    variant: `gAMWhHN00`,
                                    width: `100%`,
                                    YTMF_SHMP: e[0],
                                    ...Q(
                                      {
                                        DORIw4IdI: {
                                          style: { width: `100%` },
                                          variant: `ENu86T30n`,
                                          YTMF_SHMP: e[1],
                                        },
                                        JTqJn8ATZ: {
                                          style: { width: `100%` },
                                          variant: `ENu86T30n`,
                                          YTMF_SHMP: e[2],
                                        },
                                        mfORawNXG: { YTMF_SHMP: e[5] },
                                        O97_FvvIo: { YTMF_SHMP: e[3] },
                                        SSfGb89Px: { YTMF_SHMP: e[4] },
                                      },
                                      h,
                                      S
                                    ),
                                  }),
                                }),
                              }),
                          }),
                          d(y, {
                            links: [
                              { href: { webPageId: `jQCAFaL9Y` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `jQCAFaL9Y` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `jQCAFaL9Y` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `jQCAFaL9Y` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `jQCAFaL9Y` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `jQCAFaL9Y` }, implicitPathVariables: void 0 },
                            ],
                            children: (e) =>
                              d(D, {
                                height: 24,
                                y: (L?.y || 0) + (14 + ((L?.height || 76) - 28 - 56) / 2) + 16 + 0,
                                ...Q(
                                  {
                                    DORIw4IdI: {
                                      width: `min(max(${L?.width || `100vw`} - 40px, 1px), 1440px)`,
                                      y: (L?.y || 0) + 14 + 0 + 60 + 0 + 108,
                                    },
                                    JTqJn8ATZ: {
                                      width: `min(max(${L?.width || `100vw`} - 40px, 1px), 1440px)`,
                                      y: (L?.y || 0) + 14 + 0 + 60 + 0 + 108,
                                    },
                                  },
                                  h,
                                  S
                                ),
                                children: d(m.div, {
                                  className: `framer-16cjrkd-container`,
                                  layoutDependency: j,
                                  layoutId: `AAdyyax8q-container`,
                                  children: d(Z, {
                                    a93xq9guq: `Admissions`,
                                    height: `100%`,
                                    id: `AAdyyax8q`,
                                    layoutId: `AAdyyax8q`,
                                    variant: `gAMWhHN00`,
                                    width: `100%`,
                                    YTMF_SHMP: e[0],
                                    ...Q(
                                      {
                                        DORIw4IdI: {
                                          style: { width: `100%` },
                                          variant: `ENu86T30n`,
                                          YTMF_SHMP: e[1],
                                        },
                                        JTqJn8ATZ: {
                                          style: { width: `100%` },
                                          variant: `ENu86T30n`,
                                          YTMF_SHMP: e[2],
                                        },
                                        mfORawNXG: { YTMF_SHMP: e[5] },
                                        O97_FvvIo: { YTMF_SHMP: e[3] },
                                        SSfGb89Px: { YTMF_SHMP: e[4] },
                                      },
                                      h,
                                      S
                                    ),
                                  }),
                                }),
                              }),
                          }),
                          d(y, {
                            links: [
                              { href: { webPageId: `ivu8JWmUt` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `ivu8JWmUt` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `ivu8JWmUt` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `ivu8JWmUt` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `ivu8JWmUt` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `ivu8JWmUt` }, implicitPathVariables: void 0 },
                            ],
                            children: (e) =>
                              d(D, {
                                height: 24,
                                y: (L?.y || 0) + (14 + ((L?.height || 76) - 28 - 56) / 2) + 16 + 0,
                                ...Q(
                                  {
                                    DORIw4IdI: {
                                      width: `min(max(${L?.width || `100vw`} - 40px, 1px), 1440px)`,
                                      y: (L?.y || 0) + 14 + 0 + 60 + 0 + 162,
                                    },
                                    JTqJn8ATZ: {
                                      width: `min(max(${L?.width || `100vw`} - 40px, 1px), 1440px)`,
                                      y: (L?.y || 0) + 14 + 0 + 60 + 0 + 162,
                                    },
                                  },
                                  h,
                                  S
                                ),
                                children: d(m.div, {
                                  className: `framer-1pc0evj-container`,
                                  layoutDependency: j,
                                  layoutId: `ZjrVARWlO-container`,
                                  children: d(Z, {
                                    a93xq9guq: `Parent Resources`,
                                    height: `100%`,
                                    id: `ZjrVARWlO`,
                                    layoutId: `ZjrVARWlO`,
                                    variant: `gAMWhHN00`,
                                    width: `100%`,
                                    YTMF_SHMP: e[0],
                                    ...Q(
                                      {
                                        DORIw4IdI: {
                                          style: { width: `100%` },
                                          variant: `ENu86T30n`,
                                          YTMF_SHMP: e[1],
                                        },
                                        JTqJn8ATZ: {
                                          style: { width: `100%` },
                                          variant: `ENu86T30n`,
                                          YTMF_SHMP: e[2],
                                        },
                                        mfORawNXG: { YTMF_SHMP: e[5] },
                                        O97_FvvIo: { YTMF_SHMP: e[3] },
                                        SSfGb89Px: { YTMF_SHMP: e[4] },
                                      },
                                      h,
                                      S
                                    ),
                                  }),
                                }),
                              }),
                          }),
                          d(y, {
                            links: [
                              { href: { webPageId: `YaYN_wPwd` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `YaYN_wPwd` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `YaYN_wPwd` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `YaYN_wPwd` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `YaYN_wPwd` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `YaYN_wPwd` }, implicitPathVariables: void 0 },
                            ],
                            children: (e) =>
                              d(D, {
                                height: 24,
                                y: (L?.y || 0) + (14 + ((L?.height || 76) - 28 - 56) / 2) + 16 + 0,
                                ...Q(
                                  {
                                    DORIw4IdI: {
                                      width: `min(max(${L?.width || `100vw`} - 40px, 1px), 1440px)`,
                                      y: (L?.y || 0) + 14 + 0 + 60 + 0 + 216,
                                    },
                                    JTqJn8ATZ: {
                                      width: `min(max(${L?.width || `100vw`} - 40px, 1px), 1440px)`,
                                      y: (L?.y || 0) + 14 + 0 + 60 + 0 + 216,
                                    },
                                  },
                                  h,
                                  S
                                ),
                                children: d(m.div, {
                                  className: `framer-12d67iv-container`,
                                  layoutDependency: j,
                                  layoutId: `syyWkDfG2-container`,
                                  children: d(Z, {
                                    a93xq9guq: `Contact Us`,
                                    height: `100%`,
                                    id: `syyWkDfG2`,
                                    layoutId: `syyWkDfG2`,
                                    variant: `gAMWhHN00`,
                                    width: `100%`,
                                    YTMF_SHMP: e[0],
                                    ...Q(
                                      {
                                        DORIw4IdI: {
                                          style: { width: `100%` },
                                          variant: `ENu86T30n`,
                                          YTMF_SHMP: e[1],
                                        },
                                        JTqJn8ATZ: {
                                          style: { width: `100%` },
                                          variant: `ENu86T30n`,
                                          YTMF_SHMP: e[2],
                                        },
                                        mfORawNXG: { YTMF_SHMP: e[5] },
                                        O97_FvvIo: { YTMF_SHMP: e[3] },
                                        SSfGb89Px: { YTMF_SHMP: e[4] },
                                      },
                                      h,
                                      S
                                    ),
                                  }),
                                }),
                              }),
                          }),
                        ],
                      }),
                      d(y, {
                        links: [
                          { href: { webPageId: `KsTrxXWqp` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `KsTrxXWqp` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `KsTrxXWqp` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `KsTrxXWqp` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `KsTrxXWqp` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `KsTrxXWqp` }, implicitPathVariables: void 0 },
                        ],
                        children: (e) =>
                          d(D, {
                            height: 56,
                            y: (L?.y || 0) + (14 + ((L?.height || 76) - 28 - 56) / 2) + 0,
                            ...Q(
                              {
                                DORIw4IdI: { y: (L?.y || 0) + 14 + 0 + 320 },
                                JTqJn8ATZ: { y: (L?.y || 0) + 14 + 0 + 320 },
                              },
                              h,
                              S
                            ),
                            children: d(m.div, {
                              className: `framer-s7hsxf-container`,
                              layoutDependency: j,
                              layoutId: `HqqfC9hX6-container`,
                              style: { opacity: 1 },
                              variants: { DORIw4IdI: { opacity: 0 } },
                              children: d(Y, {
                                cNQN2FSci: !1,
                                FgXuMb2QU: `var(--token-b3069982-89a8-4b09-8494-b9ff6cfd0669, rgb(8, 22, 70))`,
                                GxZIShJ5l: e[0],
                                height: `100%`,
                                id: `HqqfC9hX6`,
                                K2qG8S8Np: `var(--token-b3069982-89a8-4b09-8494-b9ff6cfd0669, rgb(8, 22, 70))`,
                                KAHnSZI0F: `var(--token-ce18055f-bbbe-4a53-a731-e618b46c3b0e, rgb(255, 255, 255))`,
                                KL8il3rNk: `Book a Tour`,
                                layoutId: `HqqfC9hX6`,
                                uryPfyK63: `var(--token-b3069982-89a8-4b09-8494-b9ff6cfd0669, rgb(8, 22, 70))`,
                                variant: `orCqKaZ50`,
                                vvgdETNyn: {
                                  borderColor: `var(--token-866b3572-5e63-45f6-bc85-ab2ac7b1afe1, rgb(89, 91, 112)) /* {"name":"Body Small"} */`,
                                  borderStyle: `solid`,
                                  borderWidth: 1,
                                },
                                width: `100%`,
                                ...Q(
                                  {
                                    DORIw4IdI: { GxZIShJ5l: e[1] },
                                    JTqJn8ATZ: { GxZIShJ5l: e[2] },
                                    mfORawNXG: { GxZIShJ5l: e[5] },
                                    O97_FvvIo: { GxZIShJ5l: e[3] },
                                    SSfGb89Px: { GxZIShJ5l: e[4] },
                                  },
                                  h,
                                  S
                                ),
                              }),
                            }),
                          }),
                      }),
                    ],
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-8315z.framer-m0itgv, .framer-8315z .framer-m0itgv { display: block; }`,
          `.framer-8315z.framer-epvch { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: hidden; padding: 14px 120px 14px 120px; position: relative; width: 1440px; }`,
          `.framer-8315z .framer-1kmavi { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; max-width: 1440px; overflow: visible; padding: 0px; position: relative; width: 1px; z-index: 9; }`,
          `.framer-8315z .framer-13iyn47 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
          `.framer-8315z .framer-1bes2uj-container { flex: none; height: 40px; position: relative; width: 40px; }`,
          `.framer-8315z .framer-cgggxx { flex: none; height: auto; width: auto; position: relative; text-decoration: none; display: inline-flex; align-items: center; }`,
          `.framer-8315z .framer-1m55s7i { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 30px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: min-content; }`,
          `.framer-8315z .framer-939h5q-container, .framer-8315z .framer-jvqzif-container, .framer-8315z .framer-16cjrkd-container, .framer-8315z .framer-1pc0evj-container, .framer-8315z .framer-12d67iv-container, .framer-8315z .framer-s7hsxf-container { flex: none; height: auto; position: relative; width: auto; }`,
          `@supports (background: -webkit-named-image(i)) and (not (font-palette:dark)) { .framer-8315z.framer-epvch, .framer-8315z .framer-13iyn47, .framer-8315z .framer-1m55s7i { gap: 0px; } .framer-8315z.framer-epvch > * { margin: 0px; margin-left: calc(0px / 2); margin-right: calc(0px / 2); } .framer-8315z.framer-epvch > :first-child, .framer-8315z .framer-13iyn47 > :first-child, .framer-8315z .framer-1m55s7i > :first-child { margin-left: 0px; } .framer-8315z.framer-epvch > :last-child, .framer-8315z .framer-13iyn47 > :last-child, .framer-8315z .framer-1m55s7i > :last-child { margin-right: 0px; } .framer-8315z .framer-13iyn47 > * { margin: 0px; margin-left: calc(10px / 2); margin-right: calc(10px / 2); } .framer-8315z .framer-1m55s7i > * { margin: 0px; margin-left: calc(30px / 2); margin-right: calc(30px / 2); } }`,
          `.framer-8315z.framer-v-wdelvt.framer-epvch { align-content: flex-start; align-items: flex-start; height: 68px; padding: 14px 20px 14px 20px; width: 390px; }`,
          `.framer-8315z.framer-v-wdelvt .framer-1kmavi, .framer-8315z.framer-v-3fkcq2 .framer-1kmavi { align-content: flex-end; align-items: flex-end; flex-direction: column; gap: 20px; justify-content: center; }`,
          `.framer-8315z.framer-v-wdelvt .framer-13iyn47, .framer-8315z.framer-v-3fkcq2 .framer-13iyn47 { gap: unset; justify-content: space-between; width: 100%; }`,
          `.framer-8315z.framer-v-wdelvt .framer-1bes2uj-container, .framer-8315z.framer-v-3fkcq2 .framer-1bes2uj-container { cursor: pointer; order: 1; }`,
          `.framer-8315z.framer-v-wdelvt .framer-cgggxx, .framer-8315z.framer-v-3fkcq2 .framer-cgggxx { order: 0; }`,
          `.framer-8315z.framer-v-wdelvt .framer-1m55s7i, .framer-8315z.framer-v-3fkcq2 .framer-1m55s7i { flex-direction: column; width: 100%; }`,
          `.framer-8315z.framer-v-wdelvt .framer-939h5q-container, .framer-8315z.framer-v-wdelvt .framer-jvqzif-container, .framer-8315z.framer-v-wdelvt .framer-16cjrkd-container, .framer-8315z.framer-v-wdelvt .framer-1pc0evj-container, .framer-8315z.framer-v-wdelvt .framer-12d67iv-container, .framer-8315z.framer-v-3fkcq2 .framer-939h5q-container, .framer-8315z.framer-v-3fkcq2 .framer-jvqzif-container, .framer-8315z.framer-v-3fkcq2 .framer-16cjrkd-container, .framer-8315z.framer-v-3fkcq2 .framer-1pc0evj-container, .framer-8315z.framer-v-3fkcq2 .framer-12d67iv-container { width: 100%; }`,
          `@supports (background: -webkit-named-image(i)) and (not (font-palette:dark)) { .framer-8315z.framer-v-wdelvt .framer-1kmavi, .framer-8315z.framer-v-wdelvt .framer-13iyn47, .framer-8315z.framer-v-wdelvt .framer-1m55s7i { gap: 0px; } .framer-8315z.framer-v-wdelvt .framer-1kmavi > * { margin: 0px; margin-bottom: calc(20px / 2); margin-top: calc(20px / 2); } .framer-8315z.framer-v-wdelvt .framer-1kmavi > :first-child, .framer-8315z.framer-v-wdelvt .framer-1m55s7i > :first-child { margin-top: 0px; } .framer-8315z.framer-v-wdelvt .framer-1kmavi > :last-child, .framer-8315z.framer-v-wdelvt .framer-1m55s7i > :last-child { margin-bottom: 0px; } .framer-8315z.framer-v-wdelvt .framer-13iyn47 > *, .framer-8315z.framer-v-wdelvt .framer-13iyn47 > :first-child, .framer-8315z.framer-v-wdelvt .framer-13iyn47 > :last-child { margin: 0px; } .framer-8315z.framer-v-wdelvt .framer-1m55s7i > * { margin: 0px; margin-bottom: calc(30px / 2); margin-top: calc(30px / 2); } }`,
          `.framer-8315z.framer-v-3fkcq2.framer-epvch { align-content: flex-start; align-items: flex-start; padding: 14px 20px 14px 20px; width: 390px; }`,
          `@supports (background: -webkit-named-image(i)) and (not (font-palette:dark)) { .framer-8315z.framer-v-3fkcq2 .framer-1kmavi, .framer-8315z.framer-v-3fkcq2 .framer-13iyn47, .framer-8315z.framer-v-3fkcq2 .framer-1m55s7i { gap: 0px; } .framer-8315z.framer-v-3fkcq2 .framer-1kmavi > * { margin: 0px; margin-bottom: calc(20px / 2); margin-top: calc(20px / 2); } .framer-8315z.framer-v-3fkcq2 .framer-1kmavi > :first-child, .framer-8315z.framer-v-3fkcq2 .framer-1m55s7i > :first-child { margin-top: 0px; } .framer-8315z.framer-v-3fkcq2 .framer-1kmavi > :last-child, .framer-8315z.framer-v-3fkcq2 .framer-1m55s7i > :last-child { margin-bottom: 0px; } .framer-8315z.framer-v-3fkcq2 .framer-13iyn47 > *, .framer-8315z.framer-v-3fkcq2 .framer-13iyn47 > :first-child, .framer-8315z.framer-v-3fkcq2 .framer-13iyn47 > :last-child { margin: 0px; } .framer-8315z.framer-v-3fkcq2 .framer-1m55s7i > * { margin: 0px; margin-bottom: calc(30px / 2); margin-top: calc(30px / 2); } }`,
          `.framer-8315z.framer-v-1imvklv.framer-epvch, .framer-8315z.framer-v-1a8ygpt.framer-epvch { padding: 14px 60px 14px 60px; width: 1200px; }`,
        ],
        `framer-8315z`
      )),
      (ct = $),
      ($.displayName = `Nav Bar`),
      ($.defaultProps = { height: 76, width: 1440 }),
      O($, {
        variant: {
          options: [`J3cc1GwBt`, `DORIw4IdI`, `JTqJn8ATZ`, `O97_FvvIo`, `SSfGb89Px`, `mfORawNXG`],
          optionTitles: [
            `Desktop`,
            `Phone Close`,
            `Phone Open`,
            `Desktop Scroll`,
            `Laptop`,
            `Laptop Scroll`,
          ],
          title: `Variant`,
          type: A.Enum,
        },
        C638fPeBN: {
          defaultValue: `var(--token-6a7314fd-fc42-4b6f-a276-ad0adb001906, rgb(251, 249, 240)) /* {"name":"BG - Beige"} */`,
          title: `Background`,
          type: A.Color,
        },
      }),
      S($, [{ explicitInter: !0, fonts: [] }, ...Xe, ...Ze, ...Qe], {
        supportsExplicitInterCodegen: !0,
      }));
  });
function ut(e, t) {
  return {
    description: `Deepak Memorial Academy offers a nurturing and creative learning environment for young children, fostering growth, exploration, and early education.`,
    favicon: `/assets/images/dma/dma-logo.png`,
    robots: `max-image-preview:large`,
    socialImage: `/assets/images/dma/dma-logo.png`,
    title: `Deepak Memorial Academy`,
  };
}
var dt = e(() => {});
export {
  Ne as a,
  G as c,
  U as d,
  H as f,
  B as g,
  R as h,
  lt as i,
  W as l,
  ge as m,
  ut as n,
  Y as o,
  V as p,
  ct as r,
  K as s,
  dt as t,
  _e as u,
};
//# sourceMappingURL=shared-lib.CAaMpKPt.mjs.map
