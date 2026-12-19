import {mountEdgyx,renderEdgyxToast} from "./edgyx-panel.js";
import {mountCourseProgress,readEdgeExProgress} from "./course-progress.js";
import {applyLearnosityAnswer} from "./learnosity-apply.js";
import {findLearnosityContainer, waitForAnswerControls} from "./answer-controls.js";
import { createRequestError, formatRequestError } from "./request-errors.js";
import { setAnswerFieldValue, applyLearnosityTextAnswers, selectAnswerInput, editorHtmlFromText } from "./answer-fields.js";
import { createAccountLookups } from "./account-lookups.js";
/**
 * Static review of the downloaded module.js.
 * Reconstructed names are inferred. See README.md for exclusions and verification.
 * Readable source with recovered browser adapters and service configuration.
 */
var state015,
  state016,
  state017,
  state018,
  state019,
  state020,
  state021,
  state022,
  state023,
  state024,
  state025,
  state026,
  state027,
  state028,
  state029,
  state030,
  state031,
  state032,
  state033,
  state034,
  state035,
  state036,
  state037,
  state038,
  state039,
  state040,
  state041,
  state042,
  state043,
  state044,
  state045,
  state046,
  state047,
  state048,
  state049,
  state050,
  state051,
  state052,
  state053,
  state054,
  state055,
  state056,
  state057,
  state058,
  state059,
  state060,
  state061,
  state062,
  state063,
  state064,
  state065,
  state066,
  state067,
  state068,
  state069,
  state070,
  state071,
  state072;
function helper073(arg1, arg2, arg3) {
  switch (arg1) {
    case "e91yGyJ":
      return arg2 * arg3;
  }
}
async function qySLKf([arg1, arg2], arg3) {
  const value2 = arg3.oJsdiD(),
    value3 = value2.indexOf(arg1),
    value4 = arg2 - value3;
  if (value4 === 0) {
    return;
  }
  const lrnItemElement = arg1.querySelector(".lrn_item"),
    bounds = lrnItemElement.getBoundingClientRect();
  lrnItemElement.dispatchEvent(
    new MouseEvent("mousedown", {
      bubbles: true,
      cancelable: true,
      view: window,
      clientX: bounds.left + bounds.width / 2,
      clientY: bounds.top + bounds.height / 2,
      buttons: 1,
    }),
  );
  await arg3.m6M1SP(20);
  lrnItemElement.dispatchEvent(
    new MouseEvent("mouseup", {
      bubbles: true,
      cancelable: true,
      view: window,
      clientX: bounds.left + bounds.width / 2,
      clientY: bounds.top + bounds.height / 2,
      buttons: 0,
    }),
  );
  lrnItemElement.dispatchEvent(
    new MouseEvent("click", {
      bubbles: true,
      cancelable: true,
      view: window,
      clientX: bounds.left + bounds.width / 2,
      clientY: bounds.top + bounds.height / 2,
      buttons: 0,
    }),
  );
  await arg3.m6M1SP(80);
  arg1?.focus();
  await arg3.m6M1SP(50);
  let attribute = arg1.getAttribute("aria-pressed");
  if (attribute === "true") {
    arg1.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: " ",
        code: "Space",
        keyCode: 32,
        which: 32,
        bubbles: true,
        cancelable: true,
      }),
    );
    arg1.dispatchEvent(
      new KeyboardEvent("keyup", {
        key: " ",
        code: "Space",
        keyCode: 32,
        which: 32,
        bubbles: true,
        cancelable: true,
      }),
    );
    await arg3.m6M1SP(80);
  }
  arg1.dispatchEvent(
    new KeyboardEvent("keydown", {
      key: " ",
      code: "Space",
      keyCode: 32,
      which: 32,
      bubbles: true,
      cancelable: true,
    }),
  );
  arg1.dispatchEvent(
    new KeyboardEvent("keyup", {
      key: " ",
      code: "Space",
      keyCode: 32,
      which: 32,
      bubbles: true,
      cancelable: true,
    }),
  );
  await arg3.m6M1SP(100);
  const value5 = value4 > 0 ? "ArrowDown" : "ArrowUp",
    value6 = value4 > 0 ? 40 : 38;
  for (let index2 = 0; index2 < Math.abs(value4); index2++) {
    arg1.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: value5,
        code: value5,
        keyCode: value6,
        which: value6,
        bubbles: true,
        cancelable: true,
      }),
    );
    await arg3.m6M1SP(30);
    arg1.dispatchEvent(
      new KeyboardEvent("keyup", {
        key: value5,
        code: value5,
        keyCode: value6,
        which: value6,
        bubbles: true,
        cancelable: true,
      }),
    );
    await arg3.m6M1SP(80);
  }
  await arg3.m6M1SP(80);
  arg1.dispatchEvent(
    new KeyboardEvent("keydown", {
      key: " ",
      code: "Space",
      keyCode: 32,
      which: 32,
      bubbles: true,
      cancelable: true,
    }),
  );
  arg1.dispatchEvent(
    new KeyboardEvent("keyup", {
      key: " ",
      code: "Space",
      keyCode: 32,
      which: 32,
      bubbles: true,
      cancelable: true,
    }),
  );
  await arg3.m6M1SP(100);
}
function helper075() {
  "use strict";

  var [[], eh6HOg] = arguments;
  if (eh6HOg.fhYBM2p.hasShownWarning) {
    return;
  }
  eh6HOg.fhYBM2p.hasShownWarning = true;
  eh6HOg.fhYBM2p.ctx.GM_setValue(eh6HOg.Oh_lQY, true);
  window.removeEventListener("blur", eh6HOg.fhYBM2p.onBlur);
  setTimeout(function (...args) {
    var options2 = {
      KxEo0S(...args2) {
        return eh6HOg.cp7qwn(...args2);
      },
      X6RZ8_(...args2) {
        return eh6HOg.QP7aq7p(...args2);
      },
    };
    return eh6HOg.Ct53PVm(args, options2);
  }, 300);
}
function helper076() {
  "use strict";

  var [[], eh6HOg] = arguments;
  eh6HOg.KxEo0S(
    "Stay Focused",
    "Edgyx works better when this window is focused and in view. Minimizing or switching tabs may affect automation features.",
    [
      {
        text: "Got it",
        onClick: function (...response) {
          var options2 = {};
          return eh6HOg.X6RZ8_(response, options2);
        },
        color: "info",
      },
    ],
  );
}
function helper077() {
  "use strict";

  var [[], eh6HOg] = arguments;
  const nexusmodalElement = document.getElementById("nexusmodal");
  if (nexusmodalElement) {
    nexusmodalElement.classList.remove("modal--show");
  }
}
function helper078() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  const divElement = document.createElement("div");
  divElement.textContent = eh6HOg;
  return divElement.innerHTML;
}
function helper079() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  const value2 = TccqBP.MzlJTm.GM_getValue(eh6HOg, false);
  TccqBP.x22TU6.push("  " + eh6HOg + ": " + (value2 ? "ON" : "OFF"));
}
function helper080() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  return (
    "[" + eh6HOg.timestamp.toISOString() + "] [" + eh6HOg.type.toUpperCase() + "] " + eh6HOg.message
  );
}
async function helper081() {
  "use strict";

  var [[], eh6HOg] = arguments;
  const value2 = eh6HOg.aHWeak.generateDebugReport();
  try {
    await navigator.clipboard.writeText(value2);
    eh6HOg.yjz___C.classList.add("copied");
    eh6HOg.yjz___C.innerHTML = '<i class="fas fa-check"></i> Copied!';
    eh6HOg.a3YJw6("Debug info copied to clipboard", 3000);
    setTimeout(function (...args) {
      var options2 = {
        get CjzMz8() {
          return eh6HOg.yjz___C;
        },
        set CjzMz8(arg1) {
          eh6HOg.yjz___C = arg1;
        },
      };
      return eh6HOg.Y3kevU(args, options2);
    }, 2000);
  } catch {
    const textareaElement = document.createElement("textarea");
    textareaElement.value = value2;
    document.body.appendChild(textareaElement);
    textareaElement.select();
    document.execCommand("copy");
    document.body.removeChild(textareaElement);
    eh6HOg.a3YJw6("Debug info copied to clipboard", 3000);
  }
}
function helper082() {
  "use strict";

  var [[], eh6HOg] = arguments;
  eh6HOg.CjzMz8.classList.remove("copied");
  eh6HOg.CjzMz8.innerHTML = '<i class="fas fa-copy"></i> Copy Debug Info';
}
function helper083() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  const value2 = eh6HOg.timestamp.toLocaleTimeString("en-US", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  return (
    '\n            <div class="debug-log-entry log-' +
    eh6HOg.type +
    '">\n              <span class="debug-log-time">' +
    value2 +
    "</span>\n              " +
    TccqBP.kHMxF0.escapeHtml(eh6HOg.message) +
    "\n            </div>\n          "
  );
}
function helper084() {
  "use strict";

  var [[], eh6HOg] = arguments;
  const value2 = navigator.userAgent;
  let value3 = "Unknown";
  if (value2.includes("Firefox")) {
    value3 = "Firefox";
  } else {
    if (value2.includes("Edg")) {
      value3 = "Edge";
    } else {
      if (value2.includes("Chrome")) {
        value3 = "Chrome";
      } else {
        if (value2.includes("Safari")) {
          value3 = "Safari";
        } else {
          if (value2.includes("Opera")) {
            value3 = "Opera";
          }
        }
      }
    }
  }
  return value3;
}
function helper085() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  TccqBP.uMBU9w.unshift({
    type: "error",
    message: "Unhandled Promise: " + eh6HOg.reason,
    timestamp: new Date(),
  });
  TccqBP.xAlNFBI.updateConsoleOutput();
}
function helper086() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  TccqBP.HWtqVo.unshift({
    type: "error",
    message: "" + eh6HOg.message + " at " + eh6HOg.filename + ":" + eh6HOg.lineno,
    timestamp: new Date(),
  });
  TccqBP.SwrMNAE.updateConsoleOutput();
}
function helper087() {
  "use strict";

  var [[...eh6HOg], TccqBP] = arguments;
  TccqBP.YEQLRcs.originalConsole.info(...eh6HOg);
  TccqBP.UwKrgWV("info", eh6HOg);
}
function helper088() {
  "use strict";

  var [[...eh6HOg], TccqBP] = arguments;
  TccqBP.nhJvEsP.originalConsole.warn(...eh6HOg);
  TccqBP.FbnoHa("warn", eh6HOg);
}
function helper089() {
  "use strict";

  var [[...eh6HOg], TccqBP] = arguments;
  TccqBP.v1iRc4.originalConsole.error(...eh6HOg);
  TccqBP.Zqq0bS("error", eh6HOg);
}
function helper090() {
  "use strict";

  var [[...eh6HOg], TccqBP] = arguments;
  TccqBP.h7lipAM.originalConsole.log(...eh6HOg);
  TccqBP.QRO9d_Q("log", eh6HOg);
}
function helper091() {
  "use strict";

  var [[eh6HOg, TccqBP], MfwNtA] = arguments;
  const value2 = TccqBP.map(
    MfwNtA.V9OZrO(function (...args) {
      var options2 = {};
      return MfwNtA.HQxZym(args, options2);
    }),
  ).join(" ");
  if (
    eh6HOg === "error" ||
    eh6HOg === "warn" ||
    value2.includes(MfwNtA.abcNhiF.BRAND_NAME) ||
    value2.includes("nexus")
  ) {
    MfwNtA.h49kfEM.logs.unshift({
      type: eh6HOg,
      message: value2.substring(0, 500),
      timestamp: new Date(),
    });
    if (MfwNtA.h49kfEM.logs.length > MfwNtA.h49kfEM.maxLogs) {
      MfwNtA.h49kfEM.logs = MfwNtA.h49kfEM.logs.slice(0, MfwNtA.h49kfEM.maxLogs);
    }
    MfwNtA.h49kfEM.updateConsoleOutput();
  }
}
function helper092() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  if (typeof eh6HOg === "object") {
    try {
      return JSON.stringify(eh6HOg);
    } catch {
      return String(eh6HOg);
    }
  }
  return String(eh6HOg);
}
async function helper093() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  const value2 = await TccqBP.EDNLoc(eh6HOg.responseText, TccqBP.N9bl0a);
  value2.error
    ? ((TccqBP.q201xN7.removeButton.disabled = false),
      TccqBP.yt6CZE("An error occurred.", value2.message))
    : window.location.reload();
}
async function helper094() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  eh6HOg.preventDefault();
  await TccqBP.vkjKPB.removeServiceKey();
}
function helper095() {
  "use strict";

  var [[eh6HOg, TccqBP, MfwNtA, IZbVtKR], _HepyC] = arguments;
  if (!IZbVtKR) {
    return;
  }
  const element2 = _HepyC.fpPVxT_.tabs.querySelector('[data-tab="' + MfwNtA + '"]');
  if (element2) {
    element2.click();
  }
}
function helper096() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  eh6HOg.style.display = "none";
}
function helper097() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  eh6HOg.classList.remove("active");
}
function helper098() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  eh6HOg.addEventListener("click", function (...event2) {
    var options2 = {
      get XZVeFTR() {
        return eh6HOg;
      },
      get jPnVpAf() {
        return TccqBP.XxkfqI9;
      },
    };
    return TccqBP.fV2r5c(event2, options2);
  });
}
function helper099() {
  "use strict";

  var [[], eh6HOg] = arguments;
  const attribute = eh6HOg.XZVeFTR.getAttribute("data-tab");
  if (!attribute) {
    return;
  }
  eh6HOg.jPnVpAf.activateTab(eh6HOg.XZVeFTR, attribute);
  eh6HOg.jPnVpAf.ctx.GM_setValue("menuTab", attribute);
}
function helper100() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  const element2 = document.querySelector('[data-tab="' + eh6HOg + '"]');
  element2?.click();
}
function helper101() {
  "use strict";

  var [[eh6HOg, TccqBP], MfwNtA] = arguments;
  if (!MfwNtA.wtSVyM(TccqBP)) {
    eh6HOg[TccqBP] = MfwNtA.jOX9Ud_.GM_getValue(TccqBP);
  }
  return eh6HOg;
}
async function helper102() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  try {
    let parsed = await JSON.parse(eh6HOg.target?.result),
      options2 = {};
    Object.entries(parsed).forEach(
      TccqBP.C9rJ61_(function (...args) {
        var options4 = {
          get lyZsI_B() {
            return options2;
          },
          set lyZsI_B(arg1) {
            options2 = arg1;
          },
          nVGNHE2(...args2) {
            return TccqBP.gy6P9UE(...args2);
          },
        };
        return TccqBP.cHHJgEF(args, options4);
      }),
    );
    const value2 = TccqBP.xQhUVn.name.replace(".json", "").replace(new RegExp("-", "g"), " "),
      options3 = {
        id: TccqBP.ZgL3EV8.generateConfigId(),
        name: value2.charAt(0).toUpperCase() + value2.slice(1),
        data: options2,
        createdAt: Date.now(),
      };
    TccqBP.ZgL3EV8.configs.unshift(options3);
    TccqBP.ZgL3EV8.saveSavedConfigs();
    TccqBP.ZgL3EV8.renderConfigList();
    Object.entries(options2).forEach(
      TccqBP.C9rJ61_(function (...args) {
        var options4 = {
          get IR_pDhw() {
            return TccqBP.s_1PKD;
          },
          get PPZofZ() {
            return TccqBP.ZgL3EV8;
          },
          RQPldr(...args2) {
            return TccqBP.gy6P9UE(...args2);
          },
        };
        return TccqBP.K911hV(args, options4);
      }),
    );
    TccqBP.UF8PuY('\u2705 Imported "' + options3.name + '"', 5000);
  } catch (error2) {
    console.error("" + TccqBP.HaI7vhN.BRAND_NAME + ": Error loading config:", error2);
    TccqBP.UF8PuY("\u274C Error loading config. It may be corrupted.", 5000);
  }
}
function helper103() {
  "use strict";

  var [[[eh6HOg, TccqBP]], MfwNtA] = arguments;
  if (MfwNtA.RQPldr(eh6HOg)) {
    return;
  }
  MfwNtA.IR_pDhw.GM_setValue(eh6HOg, TccqBP);
  MfwNtA.PPZofZ.applyConfigValue(eh6HOg, TccqBP);
}
function helper104() {
  "use strict";

  var [[[eh6HOg, TccqBP]], MfwNtA] = arguments;
  if (!MfwNtA.nVGNHE2(eh6HOg)) {
    MfwNtA.lyZsI_B[eh6HOg] = TccqBP;
  }
}
function helper105() {
  "use strict";

  var [[eh6HOg, TccqBP, MfwNtA], IZbVtKR] = arguments;
  const blob = new Blob([eh6HOg], {
    type: MfwNtA,
  });
  if (window.navigator.msSaveOrOpenBlob) {
    window.navigator.msSaveOrOpenBlob(blob, TccqBP);
  } else {
    const aElement = document.createElement("a"),
      value2 = URL.createObjectURL(blob);
    aElement.href = value2;
    aElement.download = TccqBP;
    document.body.appendChild(aElement);
    aElement.click();
    setTimeout(function (...args) {
      var options2 = {
        get tpyiRhy() {
          return aElement;
        },
        get XuCzP6b() {
          return value2;
        },
      };
      return IZbVtKR.eWsnrZ2(args, options2);
    }, 0);
  }
}
function helper106() {
  "use strict";

  var [[], eh6HOg] = arguments;
  document.body.removeChild(eh6HOg.tpyiRhy);
  URL.revokeObjectURL(eh6HOg.XuCzP6b);
}
function helper107() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  const date2 = new Date(eh6HOg);
  return date2.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}
function helper108() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  const divElement = document.createElement("div");
  divElement.textContent = eh6HOg;
  return divElement.innerHTML;
}
function helper109() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  if (eh6HOg.key === "Enter") {
    eh6HOg.preventDefault();
    TccqBP.Qsy65iI();
  } else {
    if (eh6HOg.key === "Escape") {
      TccqBP.hfum_Mt.renderConfigList();
    }
  }
}
function helper110() {
  "use strict";

  var [[], eh6HOg] = arguments;
  const value2 = eh6HOg.MMtweH.value.trim() || eh6HOg.geHt6g.name;
  eh6HOg.ZL_3s0.renameConfig(eh6HOg.QWc_F5, value2);
}
function helper111() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  return eh6HOg.id === TccqBP.YCxmYwq;
}
function helper112() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  eh6HOg.addEventListener(
    "click",
    TccqBP.DJZiiM(function (...args) {
      var options2 = {
        get jEKWeg() {
          return eh6HOg;
        },
        get Yc7a74() {
          return TccqBP.CAuJxM7;
        },
        furaO4(...args2) {
          return TccqBP.DJZiiM(...args2);
        },
        ASAvtn0(...args2) {
          return TccqBP.J_DdJv(...args2);
        },
      };
      return TccqBP.DMlxtj(args, options2);
    }),
  );
}
function helper113() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  if (eh6HOg.target.closest(".config-item-btn, .config-rename-input")) {
    return;
  }
  const value2 = TccqBP.jEKWeg.dataset.id,
    value3 = TccqBP.Yc7a74.configs.find(
      TccqBP.furaO4(function (...args) {
        var options2 = {
          get wcl3W3k() {
            return value2;
          },
        };
        return TccqBP.ASAvtn0(args, options2);
      }),
    );
  if (value3) {
    TccqBP.Yc7a74.applyConfig(value3);
  }
}
function helper114() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  return eh6HOg.id === TccqBP.wcl3W3k;
}
function helper115() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  eh6HOg.addEventListener(
    "click",
    TccqBP.n2lcrl(function (...args) {
      var options2 = {
        get lWN5fNW() {
          return eh6HOg;
        },
        get qpAeqg() {
          return TccqBP.h2hOJYK;
        },
        kvO2zla(...args2) {
          return TccqBP.n2lcrl(...args2);
        },
        BTlKP21(...args2) {
          return TccqBP.O_4Ouc(...args2);
        },
      };
      return TccqBP.PZad40(args, options2);
    }),
  );
}
function helper116() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  eh6HOg.stopPropagation();
  const value2 = TccqBP.lWN5fNW.dataset.action,
    value3 = TccqBP.lWN5fNW.dataset.id;
  if (!value3) {
    return;
  }
  const value4 = TccqBP.qpAeqg.configs.find(
    TccqBP.kvO2zla(function (...args) {
      var options2 = {
        get sq0akMB() {
          return value3;
        },
      };
      return TccqBP.BTlKP21(args, options2);
    }),
  );
  if (!value4) {
    return;
  }
  switch (value2) {
    case "apply":
      TccqBP.qpAeqg.applyConfig(value4);
      break;
    case "rename":
      TccqBP.qpAeqg.startRename(value3);
      break;
    case "update":
      TccqBP.qpAeqg.updateConfig(value3);
      break;
    case "export":
      TccqBP.qpAeqg.exportConfig(value4);
      break;
    case "delete":
      TccqBP.qpAeqg.deleteConfig(value3);
      break;
  }
}
function helper117() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  return eh6HOg.id === TccqBP.sq0akMB;
}
function helper118() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  return (
    '\n      <div class="config-item ' +
    (eh6HOg.id === TccqBP.n3XJDUC ? "active" : "") +
    '" data-id="' +
    eh6HOg.id +
    `">
        <div class="config-item-main">
          <div class="config-item-info">
            <span class="config-item-name" data-id="` +
    eh6HOg.id +
    '">' +
    TccqBP.oETp3d.escapeHtml(eh6HOg.name) +
    '</span>\n            <span class="config-item-date">' +
    TccqBP.oETp3d.formatDate(eh6HOg.createdAt) +
    `</span>
          </div>
          <div class="config-item-actions">
            <button class="config-item-btn" data-action="rename" data-id="` +
    eh6HOg.id +
    `" title="Rename config">
              <i class="fas fa-pen"></i>
            </button>
            <button class="config-item-btn" data-action="apply" data-id="` +
    eh6HOg.id +
    `" title="Apply this config">
              <i class="fas fa-check"></i>
            </button>
            <button class="config-item-btn" data-action="update" data-id="` +
    eh6HOg.id +
    `" title="Update with current settings">
              <i class="fas fa-sync"></i>
            </button>
            <button class="config-item-btn" data-action="export" data-id="` +
    eh6HOg.id +
    `" title="Export config">
              <i class="fas fa-download"></i>
            </button>
            <button class="config-item-btn config-item-btn-danger" data-action="delete" data-id="` +
    eh6HOg.id +
    `" title="Delete config">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    `
  );
}
function helper119() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  return eh6HOg.id === TccqBP.HApaff;
}
function helper120() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  return eh6HOg.id !== TccqBP.M1NK9v;
}
function helper121() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  return eh6HOg.id === TccqBP.pg376ha;
}
function helper122() {
  "use strict";

  var [[[eh6HOg, TccqBP]], MfwNtA] = arguments;
  if (MfwNtA.yikVQrL(eh6HOg)) {
    return;
  }
  MfwNtA.bT1thWX.GM_setValue(eh6HOg, TccqBP);
  MfwNtA.G1W2od_.applyConfigValue(eh6HOg, TccqBP);
}
function helper123() {
  "use strict";

  var [[eh6HOg, TccqBP], MfwNtA] = arguments;
  if (!MfwNtA.VUHQBzG(TccqBP)) {
    eh6HOg[TccqBP] = MfwNtA.ZpDGqVI.GM_getValue(TccqBP);
  }
  return eh6HOg;
}
function helper124() {
  "use strict";

  var [[], eh6HOg] = arguments;
  return "config_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9);
}
function helper125() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  eh6HOg.addEventListener(
    "click",
    TccqBP.UQhaA1p(function (...args) {
      var options2 = {
        get _tOCUhr() {
          return TccqBP.BMdoFNJ;
        },
      };
      return TccqBP.V9vdV1(args, options2);
    }),
  );
}
function helper126() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  const value2 = eh6HOg.currentTarget.dataset.preset;
  if (value2) {
    TccqBP._tOCUhr.applyPreset(value2);
  }
}
function helper127() {
  "use strict";

  var [[], eh6HOg] = arguments;
  eh6HOg.daGOkg.createNewConfig();
}
function helper128() {
  "use strict";

  var [[], eh6HOg] = arguments;
  eh6HOg.EO594ck.exportCurrentConfig();
}
function helper129() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  TccqBP.IZnET4.loadConfig(eh6HOg);
}
function helper130() {
  "use strict";

  var [[], eh6HOg] = arguments;
  eh6HOg.udmLpo.fileInput.click();
}
function helper131() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  const items2 = [
    "red-theme",
    "green-theme",
    "purple-theme",
    "orange-theme",
    "teal-theme",
    "yellow-theme",
    "pink-theme",
    "indigo-theme",
    "rose-theme",
    "emerald-theme",
    "amber-theme",
    "slate-theme",
    "nord-theme",
    "cyber-theme",
    "blue-theme",
  ];
  document.body.classList.remove(...items2);
  const options2 = {
      blue: "blue-theme",
      red: "red-theme",
      green: "green-theme",
      purple: "purple-theme",
      orange: "orange-theme",
      teal: "teal-theme",
      yellow: "yellow-theme",
      pink: "pink-theme",
      indigo: "indigo-theme",
      rose: "rose-theme",
      emerald: "emerald-theme",
      amber: "amber-theme",
      slate: "slate-theme",
      nord: "nord-theme",
      cyber: "cyber-theme",
    },
    lowercase = String(eh6HOg || "").toLowerCase(),
    value2 = options2[lowercase];
  if (value2 && value2 !== "blue-theme") {
    document.body.classList.add(value2);
  }
}
function helper132() {
  "use strict";

  var [[eh6HOg, TccqBP, MfwNtA, IZbVtKR], _HepyC] = arguments;
  if (!IZbVtKR) {
    return;
  }
  _HepyC.a7fnJZP.themeSelect.value = MfwNtA;
  _HepyC.IdxA22k.applyTheme(MfwNtA);
}
function helper133() {
  "use strict";

  var [[eh6HOg, TccqBP, MfwNtA, IZbVtKR], _HepyC] = arguments;
  if (!IZbVtKR) {
    return;
  }
  const value2 = typeof MfwNtA === "boolean" ? MfwNtA : MfwNtA === "true";
  _HepyC.EWrg7iD.setDarkMode(value2);
}
function helper134() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  const value2 = eh6HOg.target.value;
  TccqBP.mJWOrX.applyTheme(value2);
  TccqBP.Yl544a.ctx.GM_setValue("selectedTheme", value2);
}
function helper135() {
  "use strict";

  var [[], eh6HOg] = arguments;
  const value2 = eh6HOg.N7pt7L.ctx.GM_getValue("darkModeEnabled", false),
    value3 = !value2;
  eh6HOg.N7pt7L.ctx.GM_setValue("darkModeEnabled", value3);
  eh6HOg.N7pt7L.setDarkMode(value3);
}
function helper136() {
  "use strict";

  var [[eh6HOg, TccqBP], MfwNtA] = arguments;
  const element2 = document.getElementById(eh6HOg);
  if (!element2) {
    return;
  }
  element2.classList.add("disabled");
  element2.dataset.disabledReason = TccqBP;
  const featureContentElement = element2.querySelector(".feature-content");
  if (!featureContentElement) {
    return;
  }
  if (!element2.querySelector(".disabled-message")) {
    const divElement = document.createElement("div");
    divElement.className = "disabled-message";
    divElement.innerHTML = '<i class="fas fa-lock"></i> ';
    const spanElement = document.createElement("span");
    spanElement.textContent = TccqBP;
    divElement.appendChild(spanElement);
    element2.appendChild(divElement);
  }
  element2.onclick = MfwNtA.LO9qMm(function (...args) {
    var options2 = {
      get CEb7iIO() {
        return element2;
      },
      v0C98U(...args2) {
        return MfwNtA.vDZwPV(...args2);
      },
    };
    return MfwNtA.Ekd2IsN(args, options2);
  });
}
function helper137() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  eh6HOg.preventDefault();
  eh6HOg.stopPropagation();
  TccqBP.CEb7iIO.classList.add("shake");
  setTimeout(function (...args) {
    var options2 = {
      get c1j4Pp() {
        return TccqBP.CEb7iIO;
      },
    };
    return TccqBP.v0C98U(args, options2);
  }, 400);
}
function helper138() {
  "use strict";

  var [[], eh6HOg] = arguments;
  eh6HOg.c1j4Pp.classList.remove("shake");
}
function helper139() {
  "use strict";

  var [[], eh6HOg] = arguments;
  const items2 = [
    ".course-title",
    ".profile-button",
    ".navbar-title",
    ".user-title",
    ".profile-container",
    ".nav.dave",
    ".MuiTypography-root.MuiTypography-h1.css-175o8nn",
    ".MuiTypography-root.MuiTypography-body1.css-1y6chvi",
    ".css-v0sgdn",
    ".course",
  ];
  items2.forEach(
    eh6HOg.eImobhL(function (...args) {
      var options2 = {
        BlNl5w(...args2) {
          return eh6HOg.eImobhL(...args2);
        },
        dEqS9qw(...args2) {
          return eh6HOg.jMIlob(...args2);
        },
      };
      return eh6HOg.XVOw9et(args, options2);
    }),
  );
  const courseTitleElement = document.getElementById("course-title");
  if (courseTitleElement) {
    courseTitleElement.style.filter = "";
  }
}
function helper140() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  document.querySelectorAll(eh6HOg).forEach(
    TccqBP.BlNl5w(function (...args) {
      var options2 = {};
      return TccqBP.dEqS9qw(args, options2);
    }),
  );
}
function helper141() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  eh6HOg.style.filter = "";
}
function helper142() {
  "use strict";

  var [[eh6HOg, TccqBP, MfwNtA, IZbVtKR], _HepyC] = arguments;
  if (!IZbVtKR) {
    return;
  }
  _HepyC.xq2hLm.value = String(MfwNtA);
  const value2 = parseInt(_HepyC.aLyPtvG.value),
    value3 = parseInt(_HepyC.xq2hLm.value);
  if (!isNaN(value2) && !isNaN(value3) && value2 > value3) {
    _HepyC.xq2hLm.value = value2.toString();
  }
}
function helper143() {
  "use strict";

  var [[eh6HOg, TccqBP, MfwNtA, IZbVtKR], _HepyC] = arguments;
  if (!IZbVtKR) {
    return;
  }
  _HepyC.FwOdRDK.value = String(MfwNtA);
  const value2 = parseInt(_HepyC.FwOdRDK.value),
    value3 = parseInt(_HepyC.ZeloG5.value);
  if (!isNaN(value2) && !isNaN(value3) && value2 > value3) {
    _HepyC.FwOdRDK.value = value3.toString();
  }
}
function helper144() {
  "use strict";

  var [[eh6HOg, TccqBP, MfwNtA, IZbVtKR], _HepyC] = arguments;
  if (TccqBP && !MfwNtA) {
    _HepyC.PFZhn6f.getInstance().set("isAutoWriting", false);
  }
}
function helper145() {
  "use strict";

  var [[eh6HOg, TccqBP, MfwNtA, IZbVtKR], _HepyC] = arguments;
  if (MfwNtA) {
    if (typeof window.censorPrivateInfoLoop === "function") {
      window.censorPrivateInfoLoop();
    }
  } else {
    _HepyC.XLA2sN.removeCensoring();
  }
}
function helper146() {
  "use strict";

  var [[eh6HOg, TccqBP, MfwNtA, IZbVtKR], _HepyC] = arguments;
  if (!IZbVtKR) {
    return;
  }
  _HepyC.JR1l64.value = String(MfwNtA);
}
function helper147() {
  "use strict";

  var [[eh6HOg, TccqBP, MfwNtA, IZbVtKR], _HepyC] = arguments;
  if (!IZbVtKR) {
    return;
  }
  _HepyC.QhzbO5W.value = String(MfwNtA);
}
function helper148() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  TccqBP.v1YrRXI.ctx.GM_addValueChangeListener(
    eh6HOg.id,
    TccqBP.VvnncGP(function (...args) {
      var options2 = {
        get Q4NTKE8() {
          return eh6HOg;
        },
        set Q4NTKE8(arg1) {
          eh6HOg = arg1;
        },
      };
      return TccqBP.pC7DeZ0(args, options2);
    }, 4),
  );
}
function helper149() {
  "use strict";

  var [[eh6HOg, TccqBP, MfwNtA, IZbVtKR], _HepyC] = arguments;
  if (!IZbVtKR) {
    return;
  }
  _HepyC.Q4NTKE8.value = String(MfwNtA);
}
function helper150() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  TccqBP.HZdS82.ctx.GM_addValueChangeListener(
    eh6HOg.id,
    TccqBP.g5LzaX(function (...args) {
      var options2 = {
        get BSX0lsK() {
          return eh6HOg;
        },
      };
      return TccqBP.DMOQ78k(args, options2);
    }, 4),
  );
}
function helper151() {
  "use strict";

  var [[eh6HOg, TccqBP, MfwNtA, IZbVtKR], _HepyC] = arguments;
  if (!IZbVtKR) {
    return;
  }
  _HepyC.BSX0lsK.classList.toggle("on", typeof MfwNtA === "boolean" ? MfwNtA : MfwNtA === "true");
}
function helper152() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  if (
    eh6HOg.id === "autoAssessmentMinGradeRange" ||
    eh6HOg.id === "autoAssessmentMaxGradeRange" ||
    eh6HOg.id === "videoControlsSkipper" ||
    eh6HOg.id === "videoControlsSpeed"
  ) {
    return;
  }
  let value2 = eh6HOg.id;
  const value3 = [
      "autoAdvanceMinDelay",
      "autoAdvanceMinDelayTime",
      "autoAdvanceMaxDelay",
      "autoAdvanceMaxDelayTime",
    ].includes(eh6HOg.id),
    value4 = [
      "autoSubmitMinDelay",
      "autoSubmitMinDelayTime",
      "autoSubmitMaxDelay",
      "autoSubmitMaxDelayTime",
    ].includes(eh6HOg.id);
  if (value3 && TccqBP.P0XchT) {
    value2 = "" + eh6HOg.id + "-" + TccqBP.P0XchT.value;
  } else {
    if (value4 && TccqBP._v048k) {
      value2 = "" + eh6HOg.id + "-" + TccqBP._v048k.value;
    }
  }
  const value5 = value3 || value4,
    value6 =
      eh6HOg.tagName === "INPUT" && value5 ? "0" : eh6HOg.tagName === "SELECT" && value5 ? "sec" : "",
    value7 = TccqBP.gdtHJsO.ctx.GM_getValue(value2, value6);
  if (eh6HOg.tagName === "INPUT") {
    const value9 = eh6HOg;
    value9.type === "checkbox" || value9.type === "radio"
      ? (value9.checked = String(value7) === "true")
      : (value9.value = String(value7));
  } else {
    if (eh6HOg.tagName === "SELECT") {
      eh6HOg.value = String(value7);
    }
  }
  const value8 = eh6HOg.tagName === "INPUT" ? "input" : "change";
  eh6HOg.addEventListener(
    value8,
    TccqBP.TUUMvJ(function (...args) {
      var options2 = {
        get xrTEQH() {
          return eh6HOg;
        },
        get RgqCTW() {
          return value3;
        },
        get eJxKprx() {
          return TccqBP.P0XchT;
        },
        get WMS8kdG() {
          return value4;
        },
        get CBtLFqe() {
          return TccqBP._v048k;
        },
        get Vw7SuY() {
          return TccqBP.gdtHJsO;
        },
      };
      return TccqBP.AivqZnL(args, options2);
    }),
  );
}
function helper153() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  const target2 = eh6HOg.target;
  let value2 = TccqBP.xrTEQH.id;
  if (TccqBP.RgqCTW && TccqBP.eJxKprx) {
    value2 = "" + TccqBP.xrTEQH.id + "-" + TccqBP.eJxKprx.value;
  } else {
    if (TccqBP.WMS8kdG && TccqBP.CBtLFqe) {
      value2 = "" + TccqBP.xrTEQH.id + "-" + TccqBP.CBtLFqe.value;
    }
  }
  const value3 =
    target2 instanceof HTMLInputElement && (target2.type === "checkbox" || target2.type === "radio")
      ? target2.checked.toString()
      : target2.value;
  TccqBP.Vw7SuY.ctx.GM_setValue(value2, value3);
  if (TccqBP.RgqCTW && TccqBP.eJxKprx?.value === "default") {
    TccqBP.Vw7SuY.ctx.GM_setValue(TccqBP.xrTEQH.id, value3);
  }
}
function helper154() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  return ["INPUT", "SELECT"].includes(eh6HOg.tagName);
}
function helper155() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  eh6HOg.addEventListener(
    "input",
    TccqBP.pNTbrEW(function (...args) {
      var options2 = {};
      return TccqBP.ZSpcNt1(args, options2);
    }),
  );
}
function helper156() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  const target2 = eh6HOg.target;
  let value2 = target2.value.replace(new RegExp("\\D", "g"), "");
  if (Number(value2) > 600) {
    value2 = "600";
  }
  target2.value = value2;
}
function helper157() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  return eh6HOg.tagName === "INPUT";
}
function helper158() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  const target2 = eh6HOg.target;
  TccqBP.pXnea_6.ctx.GM_setValue("autoSubmitDelayActivityType", target2.value);
  if (TccqBP.FngI4X) {
    TccqBP.FngI4X.value = TccqBP.pXnea_6.ctx.GM_getValue("autoSubmitMinDelay-" + target2.value, "0");
  }
  if (TccqBP.zKOP9f) {
    TccqBP.zKOP9f.value = TccqBP.pXnea_6.ctx.GM_getValue("autoSubmitMaxDelay-" + target2.value, "0");
  }
  if (TccqBP.PGVECE) {
    TccqBP.PGVECE.value = TccqBP.pXnea_6.ctx.GM_getValue(
      "autoSubmitMinDelayTime-" + target2.value,
      "sec",
    );
  }
  if (TccqBP.au0dd2S) {
    TccqBP.au0dd2S.value = TccqBP.pXnea_6.ctx.GM_getValue(
      "autoSubmitMaxDelayTime-" + target2.value,
      "sec",
    );
  }
}
function helper159() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  const target2 = eh6HOg.target;
  TccqBP.ubja7p.ctx.GM_setValue("autoAdvanceDelayActivityType", target2.value);
  if (TccqBP.FE9NjS) {
    TccqBP.FE9NjS.value = TccqBP.ubja7p.ctx.GM_getValue("autoAdvanceMinDelay-" + target2.value, "0");
  }
  if (TccqBP.uFvkqUx) {
    TccqBP.uFvkqUx.value = TccqBP.ubja7p.ctx.GM_getValue("autoAdvanceMaxDelay-" + target2.value, "0");
  }
  if (TccqBP.qQDoFB9) {
    TccqBP.qQDoFB9.value = TccqBP.ubja7p.ctx.GM_getValue(
      "autoAdvanceMinDelayTime-" + target2.value,
      "sec",
    );
  }
  if (TccqBP.C13uWF) {
    TccqBP.C13uWF.value = TccqBP.ubja7p.ctx.GM_getValue(
      "autoAdvanceMaxDelayTime-" + target2.value,
      "sec",
    );
  }
}
function helper160() {
  "use strict";

  var [[], eh6HOg] = arguments;
  const value2 = eh6HOg.actoRG.value.replace(new RegExp("\\D", "g"), ""),
    value3 = Math.max(50, Math.min(1000, parseInt(value2) || 100));
  eh6HOg.actoRG.value = "" + value3 + "%";
  eh6HOg.OQs74Q.ctx.GM_setValue("videoControlsSpeed", "" + value3 + "%");
}
function helper161() {
  "use strict";

  var [[], eh6HOg] = arguments;
  eh6HOg.wUpYYIE.value = eh6HOg.wUpYYIE.value.replace("%", "");
}
function helper162() {
  "use strict";

  var [[], eh6HOg] = arguments;
  eh6HOg.NiWWSFU.ctx.GM_setValue("videoControlsSkipper", eh6HOg.SGKnp4t.value);
  eh6HOg.RN7lFN();
}
function helper163() {
  "use strict";

  var [[], eh6HOg] = arguments;
  const value2 = eh6HOg.KCcQYt.value === "enabled";
  eh6HOg.WTywh1u.disabled = value2;
  if (eh6HOg.OMqOdx1) {
    eh6HOg.OMqOdx1.style.opacity = value2 ? "0.5" : "1";
  }
}
function helper164() {
  "use strict";

  var [[eh6HOg, TccqBP], MfwNtA] = arguments;
  eh6HOg.addEventListener("focus", function (...event2) {
    var options2 = {
      get yrbOQZ() {
        return eh6HOg;
      },
      set yrbOQZ(arg1) {
        eh6HOg = arg1;
      },
    };
    return MfwNtA.I4NYsb(event2, options2);
  });
  eh6HOg.addEventListener("blur", function (...event2) {
    var options2 = {
      get EJvOhVK() {
        return eh6HOg;
      },
      set EJvOhVK(arg1) {
        eh6HOg = arg1;
      },
      get PbI1Ge() {
        return MfwNtA.Ygepr8;
      },
      get TQuOsT() {
        return TccqBP;
      },
      get McQxzo() {
        return MfwNtA.doUJzc;
      },
      set McQxzo(arg1) {
        MfwNtA.doUJzc = arg1;
      },
      get iJ96GN() {
        return MfwNtA.kewIk_k;
      },
    };
    return MfwNtA.vaLSSUw(event2, options2);
  });
  eh6HOg.addEventListener("input", function (...event2) {
    var options2 = {
      get C8p4xw() {
        return MfwNtA.doUJzc;
      },
      set C8p4xw(arg1) {
        MfwNtA.doUJzc = arg1;
      },
      get RD7Rqw() {
        return MfwNtA.kewIk_k;
      },
    };
    return MfwNtA.n1yn_e(event2, options2);
  });
}
function helper165() {
  "use strict";

  var [[], eh6HOg] = arguments;
  const value2 = parseInt(eh6HOg.C8p4xw.value),
    value3 = parseInt(eh6HOg.RD7Rqw.value);
  if (!isNaN(value2) && !isNaN(value3) && value2 > value3) {
    eh6HOg.C8p4xw.value = "" + value3 + "%";
  }
}
function helper166() {
  "use strict";

  var [[], eh6HOg] = arguments;
  const value2 = eh6HOg.EJvOhVK.value.replace(new RegExp("\\D", "g"), ""),
    value3 = Math.max(0, Math.min(100, parseInt(value2) || 0));
  eh6HOg.EJvOhVK.value = "" + value3 + "%";
  eh6HOg.PbI1Ge.ctx.GM_setValue(eh6HOg.TQuOsT, "" + value3 + "%");
  const value4 = parseInt(eh6HOg.McQxzo.value),
    value5 = parseInt(eh6HOg.iJ96GN.value);
  if (value4 > value5) {
    eh6HOg.McQxzo.value = "" + value5 + "%";
    eh6HOg.PbI1Ge.ctx.GM_setValue("autoAssessmentMinGradeRange", "" + value5 + "%");
  }
}
function helper167() {
  "use strict";

  var [[], eh6HOg] = arguments;
  eh6HOg.yrbOQZ.value = eh6HOg.yrbOQZ.value.replace("%", "");
}
function helper168() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  if (eh6HOg.dataset.unavailable === "true" || eh6HOg.dataset.managed === "true") {
    eh6HOg.classList.remove("on");
    TccqBP.Ki0Ouh.ctx.GM_setValue(eh6HOg.id, false);
    return;
  }
  const value2 = eh6HOg.id,
    value3 = TccqBP.Ki0Ouh.ctx.GM_getValue(value2, false);
  eh6HOg.classList.toggle("on", value3);
  eh6HOg.addEventListener("click", function (...event2) {
    var options2 = {
      get wDDX4pB() {
        return eh6HOg;
      },
      get ZgtbYBX() {
        return TccqBP.Ki0Ouh;
      },
      get hps0eu6() {
        return value2;
      },
    };
    return TccqBP.wCzyCIG(event2, options2);
  });
}
function helper169() {
  "use strict";

  var [[], eh6HOg] = arguments;
  const value2 = eh6HOg.wDDX4pB.classList.toggle("on");
  eh6HOg.ZgtbYBX.ctx.GM_setValue(eh6HOg.hps0eu6, value2);
}
function helper170() {
  "use strict";

  var [[eh6HOg, TccqBP, MfwNtA], IZbVtKR] = arguments;
  const bounds = eh6HOg.getBoundingClientRect(),
    value2 = Math.max(bounds.width, bounds.height),
    spanElement = document.createElement("span");
  spanElement.className = "ripple";
  spanElement.style.width = spanElement.style.height = "" + value2 + "px";
  spanElement.style.left = "" + (TccqBP - bounds.left - value2 / 2) + "px";
  spanElement.style.top = "" + (MfwNtA - bounds.top - value2 / 2) + "px";
  eh6HOg.appendChild(spanElement);
  setTimeout(function (...args) {
    var options2 = {
      get LYnvIN() {
        return spanElement;
      },
    };
    return IZbVtKR.INyMMa(args, options2);
  }, 500);
}
function helper171() {
  "use strict";

  var [[], eh6HOg] = arguments;
  eh6HOg.LYnvIN.remove();
}
function helper172() {
  "use strict";

  var [[], eh6HOg] = arguments;
  eh6HOg.WlSLlud.enforceVisibility();
}
function helper173() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  const container = eh6HOg.target.closest("button, .tab-button");
  if (!container || !TccqBP.HrKlQP.menu.contains(container)) {
    return;
  }
  TccqBP.HrKlQP.addRipple(container, eh6HOg.clientX, eh6HOg.clientY);
}
function helper174() {
  "use strict";

  var [[], eh6HOg] = arguments;
  const value2 = eh6HOg.ENwTVi.menu.classList.toggle("collapsed");
  eh6HOg.ENwTVi.ctx.GM_setValue("menuCollapsed", value2);
  eh6HOg.ENwTVi.collapseButton.innerHTML =
    '<i class="fas fa-chevron-' + (value2 ? "right" : "left") + '"></i>';
}
function helper175() {
  "use strict";

  var [[], eh6HOg] = arguments;
  eh6HOg.t7hhRGl.endDrag();
}
function helper176() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  TccqBP.foXatP.handleTouchMove(eh6HOg);
}
function helper177() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  TccqBP.l0h7Heo.handleTouchStart(eh6HOg);
}
function helper178() {
  "use strict";

  var [[], eh6HOg] = arguments;
  eh6HOg.WmVUeaO.endDrag();
}
function helper179() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  TccqBP.chiQp4.handleMouseMove(eh6HOg);
}
function helper180() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  TccqBP.fdArHW.handleMouseDown(eh6HOg);
}
function helper181() {
  "use strict";

  var [[eh6HOg, TccqBP, MfwNtA, IZbVtKR], _HepyC] = arguments;
  _HepyC._phclw9.menu.style.display = MfwNtA ? "none" : "";
}
function helper182() {
  "use strict";

  var [[eh6HOg, TccqBP, MfwNtA, IZbVtKR], _HepyC] = arguments;
  if (!IZbVtKR) {
    return;
  }
  _HepyC.vup0GSl.menu.classList.toggle(
    "collapsed",
    typeof MfwNtA === "boolean" ? MfwNtA : MfwNtA === "true",
  );
  _HepyC.vup0GSl.collapseButton.innerHTML =
    '<i class="fas fa-chevron-' + (MfwNtA ? "right" : "left") + '"></i>';
}
function helper183() {
  "use strict";

  var [[eh6HOg, TccqBP, MfwNtA, IZbVtKR], _HepyC] = arguments;
  if (IZbVtKR) {
    const value2 = _HepyC.dxnQdXs.clampPosition(
      parseInt(_HepyC.dxnQdXs.menu.style.left, 10) || 0,
      Number(MfwNtA),
    );
    _HepyC.dxnQdXs.menu.style.transition = "top 0.3s ease";
    _HepyC.dxnQdXs.menu.style.top = "" + value2.top + "px";
  }
}
function helper184() {
  "use strict";

  var [[eh6HOg, TccqBP, MfwNtA, IZbVtKR], _HepyC] = arguments;
  if (IZbVtKR) {
    const value2 = _HepyC.NSnDMFo.clampPosition(
      Number(MfwNtA),
      parseInt(_HepyC.NSnDMFo.menu.style.top, 10) || 0,
    );
    _HepyC.NSnDMFo.menu.style.transition = "left 0.3s ease";
    _HepyC.NSnDMFo.menu.style.left = "" + value2.left + "px";
  }
}
function helper185() {
  "use strict";

  var [[], eh6HOg] = arguments;
  eh6HOg._IFrBzR.enforceVisibility();
}
async function V3njigr([arg1, arg2, arg3], arg4) {
  let value2;
  const value3 = arg3[0];
  if (typeof value3 === "string") {
    value2 = value3;
  } else {
    if (value3 instanceof globalThis.Request) {
      value2 = value3.url;
    } else {
      if (value3 instanceof URL) {
        value2 = value3.href;
      }
    }
  }
  if (value2?.includes("/api/graphql")) {
    const value4 = await arg1.apply(arg2, arg3);
    if (value4.ok) {
      const value5 = value4.clone();
      value5
        .json()
        .then((arg12) => {
          try {
            if (
              arg12?.data?.path?.segments &&
              Array.isArray(arg12.data.path.segments) &&
              arg12.data.path.featuredSegmentId === null
            ) {
              const { segments: TccqBP } = arg12.data.path;
              if (TccqBP.length > 0) {
                const filtered = TccqBP.map((item) => {
                  const value6 = item?.components?.[0];
                  return value6?.content?.components || null;
                }).filter((item) => {
                  return item !== null;
                });
                if (filtered.length > 0) {
                  arg4.KT6Qh89.set("questionComponentsEx", filtered);
                }
              }
            }
          } catch (error2) {}
        })
        .catch(() => {});
    }
    return value4;
  }
  return arg1.apply(arg2, arg3);
}
function helper186() {
  "use strict";

  var [[eh6HOg], TccqBP] = arguments;
  Object.entries(eh6HOg).forEach(([arg1, arg2]) => {
    this.set(arg1, arg2);
  });
}
function helper187() {
  "use strict";

  var [[], eh6HOg] = arguments;
  if (!eh6HOg.bEBm0nL.instance) {
    eh6HOg.bEBm0nL.instance = new eh6HOg.bEBm0nL();
  }
  return eh6HOg.bEBm0nL.instance;
}
function helper188(arg1, arg2 = 1) {
  Object.defineProperty(arg1, "length", {
    value: arg2,
    configurable: false,
  });
  return arg1;
}
let state189 = null;
/* xGnDN2d */
function setApiBase(baseUrl) {
  try {
    const url = new URL(baseUrl);
    if (url.protocol === "https:" || (url.protocol === "http:" && ["127.0.0.1", "localhost"].includes(url.hostname))) state189 = url.origin;
  } catch {}
}

/* iu_1MvY */
function apiBase() {
  return state189 || config._bakedBaseUrl;
}
const config = {
    BRAND_NAME: "Edgyx",
    _bakedBaseUrl: "http://127.0.0.1:4181",
    get BASE_URL() {
      return apiBase();
    },
    PURCHASE_KEY_URL: "https://edgyx.net/pricing/",
    SUPPORT_URL: "https://discord.gg/WGvuBQnsE9",
    SECRET_KEY_BASE64: "NkZCcW5HMHoyOWNVcDE0S2xzZWt0U3drcWg0OG9xYUQ=",
    MAX_RETRY_ATTEMPTS: 5,
    RETRY_DELAY: 1000,
  },
  endpoints = {
    get AUTH_LOGIN() {
      return "" + config.BASE_URL + "/api/auth/login";
    },
  },
  defaultSettings = {
    menuTheme: "Blue",
    autoAdvanceFeature: true,
    autoAdvanceSkipLocked: "true",
    autoAdvanceMuteVideos: "true",
    autoAdvanceShowTimer: "true",
    autoAdvanceSkipGraded: "true",
    autoAdvanceDelayActivityType: "default",
    autoAdvanceMinDelay: "0",
    autoAdvanceMinDelayTime: "sec",
    autoAdvanceMaxDelay: "0",
    autoAdvanceMaxDelayTime: "sec",
    "autoAdvanceMinDelay-default": "0",
    "autoAdvanceMaxDelay-default": "0",
    "autoAdvanceMinDelayTime-default": "sec",
    "autoAdvanceMaxDelayTime-default": "sec",
    "autoAdvanceMinDelay-assignment": "45",
    "autoAdvanceMaxDelay-assignment": "60",
    "autoAdvanceMinDelayTime-assignment": "sec",
    "autoAdvanceMaxDelayTime-assignment": "sec",
    "autoAdvanceMinDelay-ungraded": "5",
    "autoAdvanceMaxDelay-ungraded": "10",
    "autoAdvanceMinDelayTime-ungraded": "sec",
    "autoAdvanceMaxDelayTime-ungraded": "sec",
    autoSubmitFeature: true,
    autoSubmitDelayActivityType: "quiz",
    autoSubmitMinDelay: 5,
    autoSubmitMinDelayTime: "sec",
    autoSubmitMaxDelay: 15,
    autoSubmitMaxDelayTime: "sec",
    autoNotesFeature: true,
    autoAssessmentFeature: true,
    autoAnswerFeature: true,
    autoAssessmentMethod: "regular",
    autoAssessmentMinGradeRange: "85%",
    autoAssessmentMaxGradeRange: "100%",
    autoAssessmentGuessUnknown: "ai",
    autoAssignmentFeature: true,
    autoAssignmentGuessUnknown: "ai",
    autoWriteFeature: false,
    autoWriteEssaysEnabled: false,
    autoWriteAiMethod: "aihumanize",
    autoWriteOnlineContentMethod: "keywords",
    autoInstructionFeature: true,
    autoProjectFeature: false,
    autoProjectMethod: "corruptedFile",
    skipLanguageFeature: true,
    skipLanguageSpeaking: "disabled",
    skipVideosExFeature: false,
    videoControlsFeature: false,
    videoControlsSkipper: "disabled",
    videoControlsSpeed: "100%",
    preventLogoutFeature: false,
    censorPrivateInfoFeature: false,
    menuCollapsed: false,
    menuHidden: false,
    menuTab: "features",
    menuLeft: 0,
    menuTop: 0,
    darkModeEnabled: true,
    "autoSubmitMinDelay-quiz": "10",
    "autoSubmitMaxDelay-quiz": "15",
    "autoSubmitMinDelayTime-quiz": "mins",
    "autoSubmitMaxDelayTime-quiz": "mins",
    "autoSubmitMinDelay-test": "25",
    "autoSubmitMinDelayTime-test": "mins",
    "autoSubmitMaxDelay-test": "30",
    "autoSubmitMaxDelayTime-test": "mins",
    "autoSubmitMinDelay-exam": "50",
    "autoSubmitMaxDelay-exam": "55",
    "autoSubmitMinDelayTime-exam": "mins",
    "autoSubmitMaxDelayTime-exam": "mins",
    "autoSubmitMinDelay-writing": "5",
    "autoSubmitMaxDelay-writing": "7",
    "autoSubmitMinDelayTime-writing": "mins",
    "autoSubmitMaxDelayTime-writing": "mins",
    "autoSubmitMinDelay-language": "1",
    "autoSubmitMinDelayTime-language": "mins",
    "autoSubmitMaxDelay-language": "2",
    "autoSubmitMaxDelayTime-language": "mins",
    "autoSubmitMinDelay-project": "5",
    "autoSubmitMaxDelay-project": "6",
    "autoSubmitMinDelayTime-project": "mins",
    "autoSubmitMaxDelayTime-project": "mins",
    "autoSubmitMinDelay-vocabulary": "15",
    "autoSubmitMaxDelay-vocabulary": "30",
    "autoSubmitMinDelay-assignment": "5",
    "autoSubmitMaxDelay-assignment": "10",
    "autoSubmitMinDelayTime-assignment": "sec",
    "autoSubmitMaxDelayTime-assignment": "sec",
    "autoSubmitMinDelay-tutorial": "2",
    "autoSubmitMaxDelay-tutorial": "4",
    "autoSubmitMinDelayTime-tutorial": "sec",
    "autoSubmitMaxDelayTime-tutorial": "sec",
    "autoSubmitMinDelay-pretest": "5",
    "autoSubmitMaxDelay-pretest": "10",
    "autoSubmitMinDelayTime-pretest": "mins",
    "autoSubmitMaxDelayTime-pretest": "mins",
    "autoSubmitMinDelay-masterytest": "10",
    "autoSubmitMaxDelay-masterytest": "15",
    "autoSubmitMinDelayTime-masterytest": "mins",
    "autoSubmitMaxDelayTime-masterytest": "mins",
    "autoSubmitMinDelay-posttest": "20",
    "autoSubmitMaxDelay-posttest": "30",
    "autoSubmitMinDelayTime-posttest": "mins",
    "autoSubmitMaxDelayTime-posttest": "mins",
    "autoSubmitMinDelay-eoctest": "45",
    "autoSubmitMaxDelay-eoctest": "55",
    "autoSubmitMinDelayTime-eoctest": "mins",
    "autoSubmitMaxDelayTime-eoctest": "mins",
    firstRun: true,
    focusWarningShown: false,
  },
  state190 = [
    "Quiz",
    "Unit Test",
    "Cumulative Exam",
    "Cumulative Exam Assessment",
    "Topic Test",
    "Test",
    "Practice Test",
    "Exam",
    "Pre-Test",
    "Pretest",
    "Lab Assessment",
    "CultureGrams",
    "Culture: Video Comprehension Question",
    "Listening: Conversations",
  ];
class SharedState {
  constructor() {
    this.state = {
      questionComponentsEx: [],
    };
    this.listeners = new Map();
  }
  static getInstance(...args) {
    var options2 = {
      get bEBm0nL() {
        return SharedState;
      },
      set bEBm0nL(arg1) {
        SharedState = arg1;
      },
    };
    return helper187(args, options2);
  }
  get(arg1) {
    return this.state[arg1];
  }
  set(arg1, arg2) {
    const value2 = this.state[arg1];
    this.state[arg1] = arg2;
    if (value2 !== arg2) {
      this.notifyListeners(arg1, arg2);
    }
  }
  setMultiple(...args) {
    var options2 = {};
    return helper186(args, options2);
  }
  has(arg1) {
    return arg1 in this.state;
  }
  delete(arg1) {
    if (arg1 in this.state) {
      delete this.state[arg1];
      this.notifyListeners(arg1, undefined);
      return true;
    }
    return false;
  }
  getAll() {
    return {
      ...this.state,
    };
  }
  clear() {
    const items2 = ["scriptVersion"];
    Object.keys(this.state).forEach((item) => {
      if (!items2.includes(item)) {
        delete this.state[item];
      }
    });
  }
  on(arg1, arg2) {
    if (!this.listeners.has(arg1)) {
      this.listeners.set(arg1, new Set());
    }
    this.listeners.get(arg1).add(arg2);
    return () => {
      const value2 = this.listeners.get(arg1);
      if (value2) {
        value2.delete(arg2);
        if (value2.size === 0) {
          this.listeners.delete(arg1);
        }
      }
    };
  }
  notifyListeners(arg1, arg2) {
    const value2 = this.listeners.get(arg1);
    if (value2) {
      value2.forEach((item) => {
        item(arg2);
      });
    }
  }
  async waitFor(arg1, arg2, arg3 = 30000) {
    const value2 = this.get(arg1),
      value3 =
        arg2 ||
        ((arg12) => {
          return !!arg12;
        });
    if (value3(value2)) {
      return value2;
    }
    return new Promise((resolve2, reject) => {
      const value4 = setTimeout(() => {
          value5();
          reject(new Error('Timeout waiting for key "' + arg1 + '"'));
        }, arg3),
        value5 = this.on(arg1, (arg12) => {
          if (value3(arg12)) {
            clearTimeout(value4);
            value5();
            resolve2(arg12);
          }
        });
    });
  }
}
const state192 = SharedState.getInstance();
/* Sa2dU5S */
function decodeTokenPart(arg1) {
  arg1 = arg1.replace(new RegExp("-", "g"), "+").replace(new RegExp("_", "g"), "/");
  const value2 = "=".repeat((4 - (arg1.length % 4)) % 4);
  return atob(arg1 + value2);
}
/* w2CWHTL */
function helper193(arg1) {
  const value2 = atob(arg1),
    length2 = value2.length,
    bytes = new Uint8Array(length2);
  for (let index2 = 0; index2 < length2; index2++) bytes[index2] = value2.charCodeAt(index2);
  return bytes;
}
/* FMuaF7U */
function helper194(arg1) {
  let value2 = "";
  for (let index2 = 0; index2 < arg1.length; index2++) value2 += String.fromCharCode(arg1[index2]);
  return btoa(value2);
}
/* W79gVP → gUhBAE */
async function importKey() {
  const keyBytes = helper193(config.SECRET_KEY_BASE64);
  return crypto.subtle.importKey(
    "raw",
    keyBytes,
    {
      name: "AES-GCM",
    },
    false,
    ["encrypt", "decrypt"],
  );
}
/* FkI33H → OIhvp1m */
async function encryptMessage(payload2, key2) {
  const iv2 = crypto.getRandomValues(new Uint8Array(12)),
    plaintext = new TextEncoder().encode(JSON.stringify(payload2)),
    ciphertext2 = await crypto.subtle.encrypt(
      {
        name: "AES-GCM",
        iv: iv2,
      },
      key2,
      plaintext,
    ),
    envelope = new Uint8Array(iv2.length + ciphertext2.byteLength);
  envelope.set(iv2, 0);
  envelope.set(new Uint8Array(ciphertext2), iv2.length);
  return helper194(envelope);
}
/* KtyJPsS → CG7TyVa */
async function decryptMessage(encoded, key2) {
  const bytes = helper193(encoded),
    iv2 = bytes.slice(0, 12),
    ciphertext2 = bytes.slice(12),
    plaintext = await crypto.subtle.decrypt(
      {
        name: "AES-GCM",
        iv: iv2,
      },
      key2,
      ciphertext2,
    );
  return await JSON.parse(new TextDecoder().decode(plaintext));
}
/* Bc98ehD → IjPzyt */
async function login(
  options2,
  request2 = globalThis.GM_xmlhttpRequest,
  registerMenu = globalThis.GM_registerMenuCommand,
) {
  if (request2.customBackend) return request2.customBackend.login();
  const pageUrl = window.location.href;
  let userId2 = null;
  if (pageUrl.includes("edgenuity.com") && true) {
    userId2 = await retry(edgenuityId);
  } else {
    if (pageUrl.includes("edmentum.com") && true) {
      const value2 = await retry(edmentumProfile);
      userId2 = value2?.id || value2?.studentId || value2?.userId;
    } else {
      throw new Error("Unsupported platform.");
    }
  }
  const key2 = await importKey();
  let beta2 = false;
  try {
    beta2 =
      typeof GM_getValue === "function" && String(GM_getValue("nexusBetaChannel", false)) === "true";
  } catch {}
  const fields2 = {
      userId: String(userId2 || "unknown"),
      isNova: false,
      isSlide: false,
      platform: options2.platform,
      noModule: options2.noModule || false,
      beta: beta2,
    },
    encrypted = await encryptMessage(fields2, key2);
  if (fields2.userId) {
    registerMenu("" + config.BRAND_NAME + ": Copy user ID", () => {
      navigator.clipboard.writeText(fields2.userId);
      alert("User ID copied to clipboard.");
    });
  }
  return await new Promise((resolve2, reject) => {
    request2({
      method: "POST",
      url: "" + endpoints.AUTH_LOGIN,
      data: encrypted,
      headers: {
        "Content-Type": "text/plain",
      },
      onload: async (response) => {
        try {
          const value2 = response.responseText,
            response2 = await decryptMessage(value2, key2);
          response2.error
            ? reject(new Error(response2.message || "Authentication failed."))
            : resolve2(response2);
        } catch (error2) {
          reject(error2);
        }
      },
      onerror: (response) => {
        reject(new Error("Network error during authentication."));
      },
    });
  });
}
/* a2yyWNN → dhzANG1 */
async function edgenuityId() {
  return createAccountLookups().edgenuityId();
}
/* kvycEdd → sj95wIL */
async function edgenuityProfile() {
  return createAccountLookups().edgenuityProfile();
}
/* K1y9qX → ZtdC_n */
async function edmentumProfile() {
  return createAccountLookups().edmentumProfile();
}
let state195 = null;
/* AjQ9dqw → zcq_dS */
async function loadProfile() {
  if (state195) {
    return state195;
  }
  state195 = (async () => {
    const href2 = window.location.href;
    if (href2.includes("edgenuity.com")) {
      return await retry(edgenuityProfile);
    } else {
      if (href2.includes("edmentum.com")) {
        return await retry(edmentumProfile);
      } else {
        throw new Error("Unsupported platform.");
      }
    }
  })();
  state195.catch(() => {
    state195 = null;
  });
  return state195;
}
/* q3UjKOP → RgOVyk9 */
async function retry(operation, maxAttempts = 5) {
  let attempt = 0,
    lastError;
  const sleep = (arg1) => {
    return new Promise((resolve2) => {
      return setTimeout(resolve2, arg1);
    });
  };
  while (attempt < maxAttempts)
    try {
      return await operation();
    } catch (error2) {
      lastError = error2;
      attempt++;
      const value2 = Math.pow(2, attempt) * 100;
      await sleep(value2);
    }
  throw new Error(
    "Max retries reached: " + (lastError instanceof Error ? lastError.message : String(lastError)),
  );
}
const state196 = helper073("e91yGyJ", 30, 60) * 1000;
/* uQhYeL → Rkk54z */
async function cacheIdentity(platform2) {
  if (platform2 === "edgenuity") {
    try {
      return await edgenuityId();
    } catch {
      return "";
    }
  }
  return "__platform__:" + platform2;
}
/* uZhNTWd */
function readCache(getValue2, key2, maxAge, platform2, userId2) {
  try {
    const value2 = getValue2(key2, "");
    if (!value2) {
      return null;
    }
    const parsed = JSON.parse(value2);
    if (
      !parsed ||
      typeof parsed.timestamp !== "number" ||
      !parsed.data ||
      typeof parsed.userId !== "string" ||
      parsed.platform !== platform2
    ) {
      return null;
    }
    if (Date.now() - parsed.timestamp > maxAge) {
      return null;
    }
    if (userId2 && parsed.userId !== userId2) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}
/* gTeqL7 */
function saveCache(setValue2, key2, data2, userId2, platform2) {
  try {
    setValue2(
      key2,
      JSON.stringify({
        data: data2,
        userId: userId2,
        platform: platform2,
        timestamp: Date.now(),
      }),
    );
  } catch {}
}
/* Q6ctFxR → WsEI3yr */
async function loginWithCache(
  options2,
  request2,
  getValue2,
  setValue2,
  registerMenu,
  cacheOptions = {},
) {
  if (request2?.customBackend) return login(options2, request2, registerMenu);
  const storageKey2 = cacheOptions.storageKey ?? "nexusAuthCache",
    ttlMs2 = cacheOptions.ttlMs ?? state196,
    platform2 = options2.platform,
    userId2 = await cacheIdentity(platform2),
    cached = readCache(getValue2, storageKey2, ttlMs2, platform2, userId2);
  if (cached) {
    if (userId2 && !userId2.startsWith("__platform__:")) {
      registerMenu("" + config.BRAND_NAME + ": Copy user ID", () => {
        navigator.clipboard.writeText(userId2);
        alert("User ID copied to clipboard.");
      });
    }
    return cached.data;
  }
  const response = await login(options2, request2, registerMenu);
  saveCache(setValue2, storageKey2, response, userId2, platform2);
  return response;
}
// KikeSd: observe EdgeEx GraphQL responses through the existing response handler.
function helper197() {
  if (!window.location.href.includes("student.ex")) return;
  const originalFetch = window.fetch;
  window.fetch = new Proxy(originalFetch, {
    async apply(target, thisArg, args) {
      return V3njigr([target, thisArg, args], { KT6Qh89: state192 });
    },
  });
}
const state198 = "/LMSAPI/req/Session/LogSession";
/* VLTBuQs */

// BXvdcVM/VLTBuQs: suppress the original session-log endpoint.
function helper200() {
  const isSessionLog = url => !!url && url.includes(state198);
  const originalFetch = window.fetch;
  window.fetch = new Proxy(originalFetch, {
    apply(target, thisArg, args) {
      const input = args[0];
      const url = typeof input === "string" ? input
        : input instanceof Request ? input.url
        : input instanceof URL ? input.href : undefined;
      if (isSessionLog(url)) return Promise.resolve(new Response(null, { status: 204, statusText: "No Content" }));
      return target.apply(thisArg, args);
    },
  });
  const originalOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (method, url, ...args) {
    const href = typeof url === "string" ? url : url?.href;
    if (isSessionLog(href)) return originalOpen.call(this, "GET", "data:text/plain,", ...args);
    return originalOpen.call(this, method, url, ...args);
  };
  if (typeof navigator !== "undefined" && navigator.sendBeacon) {
    const originalBeacon = navigator.sendBeacon.bind(navigator);
    try {
      navigator.sendBeacon = function (url, data) {
        const href = typeof url === "string" ? url : url?.href;
        if (isSessionLog(href)) return true;
        return originalBeacon(url, data);
      };
    } catch {}
  }
}
/* xJdtaT → mGB0NNX */
async function loadIcons() {
  const linkElement = document.createElement("link");
  linkElement.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css";
  linkElement.rel = "stylesheet";
  linkElement.type = "text/css";
  linkElement.crossOrigin = "anonymous";
  linkElement.referrerPolicy = "no-referrer";
  document.head.appendChild(linkElement);
}
/* y8PCpXj → YfSf5Gv */
async function loadTheme(context2) {
  if (context2.customBackend) {
    context2.GM_addStyle(context2.customBackend.asset("style.css"));
    return loadDarkTheme(context2);
  }
  const value2 = await fetch("" + context2.baseURL + "/static/style.css").then((arg1) => {
    return arg1.text();
  });
  context2.GM_addStyle(value2);
  await loadDarkTheme(context2);
}
/* LjWGMJp → j0aw3ui */
async function loadDarkTheme(context2) {
  if (context2.customBackend) {
    const styleElement = document.createElement("style");
    styleElement.id = "dark-mode-css";
    styleElement.textContent = context2.customBackend.asset("darkStyles.css");
    document.head.appendChild(styleElement);
    return;
  }
  const value2 = await fetch("" + context2.baseURL + "/static/darkStyles.css").then((arg1) => {
      return arg1.text();
    }),
    styleElement = document.createElement("style");
  styleElement.id = "dark-mode-css";
  styleElement.innerHTML = value2;
  document.head.appendChild(styleElement);
}
/* Mwt8FU */
function helper201(arg1, arg2) {
  const value2 = String(arg1.GM_getValue(arg2, "false")),
    value3 = value2 === "true",
    element2 = document.querySelector(".feature#" + arg2);
  if (element2) {
    return element2.classList.contains("on") && value3;
  }
  return value3;
}
/* DEo3Q1 → OuM3Yzu */
function helper202(arg1, arg2, arg3 = false) {
  const element2 = document.getElementById(arg2);
  if (element2) {
    element2.classList.remove("on");
  }
  if (!arg3) {
    arg1.GM_setValue(arg2, false);
  }
}
/* ke2Xp_m */
function helper203(arg1, arg2) {
  let value2;
  return (...args) => {
    clearTimeout(value2);
    value2 = setTimeout(() => {
      return arg1(...args);
    }, arg2);
  };
}
/* hX3ZGH */
function helper204(arg1) {
  if (!arg1) {
    return false;
  }
  const value2 =
    arg1.getClientRects().length > 0 &&
    window.getComputedStyle(arg1).display !== "none" &&
    window.getComputedStyle(arg1).visibility !== "hidden";
  return value2;
}
/* PpYYvA4 → kY6h6M9 */
async function helper205(arg1) {
  return new Promise((resolve2) => {
    return setTimeout(resolve2, arg1);
  });
}
/* icqgfm */
function helper206(arg1) {
  const value2 = arg1.getMonth() + 1,
    value3 = arg1.getDate(),
    value4 = arg1.getFullYear(),
    value5 = arg1.getHours(),
    value6 = arg1.getMinutes();
  return {
    mmddyyyy: "" + value2 + "/" + value3 + "/" + value4,
    hhmmpm:
      "" +
      (value5 % 12 || 12) +
      ":" +
      value6.toString().padStart(2, "0") +
      " " +
      (value5 >= 12 ? "PM" : "AM"),
  };
}
/* Q48m3H */
function helper207(arg1) {
  return document.getElementById(arg1);
}
/* s8ZY6m */
function helper208(arg1) {
  const value2 = helper207(arg1);
  if (!value2) {
    throw new Error('Required element with id "' + arg1 + '" not found');
  }
  return value2;
}
/* wR1_9SS */
function helper209(arg1, arg2) {
  return Math.floor(Math.random() * (arg2 - arg1 + 1)) + arg1;
}
/* KqrXbu → DWdHz_ */
async function typeText(text2, field, delayMs = 50) {
  if (!field) {
    return;
  }
  field.focus();
  for (const item of text2) {
    const keyEvent = new KeyboardEvent("keydown", {
      key: item,
      code: "Key" + item.toUpperCase(),
      keyCode: item.charCodeAt(0),
      which: item.charCodeAt(0),
      bubbles: true,
    });
    field.dispatchEvent(keyEvent);
    document.execCommand("insertText", false, item);
    await new Promise((resolve2) => {
      return setTimeout(resolve2, delayMs);
    });
  }
  field.dispatchEvent(
    new Event("input", {
      bubbles: true,
    }),
  );
}
/* BizLAI */
function helper210(arg1, arg2) {
  if (!arg1) {
    return;
  }
  const value2 = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
  value2.call(arg1, arg2);
  const items2 = ["input", "change", "blur"];
  items2.forEach((item) => {
    arg1.dispatchEvent(
      new Event(item, {
        bubbles: true,
      }),
    );
  });
  arg1.focus();
  arg1.blur();
}
/* NAaqBvU → XGp2mz */
async function waitUntilVisible(arg1, { interval: arg2 = 50, timeout: arg3 = 3000 } = {}) {
  const value2 = Date.now();
  return new Promise((resolve2, reject) => {
    const handler = () => {
      if (arg1 && arg1.offsetParent !== null && arg1.getClientRects().length) {
        return resolve2();
      }
      if (Date.now() - value2 > arg3) {
        return reject(new Error("Timed out waiting for element to become visible"));
      }
      setTimeout(handler, arg2);
    };
    handler();
  });
}
/* d3clr1i → gWQqg52 */
async function pollCondition(arg1, { interval: arg2 = 50, timeout: arg3 = 3000 } = {}) {
  const value2 = Date.now();
  return new Promise((resolve2, reject) => {
    const handler = () => {
      if (arg1()) {
        return resolve2();
      }
      if (Date.now() - value2 > arg3) {
        return reject(new Error("Timed out waiting for condition to be met"));
      }
      setTimeout(handler, arg2);
    };
    handler();
  });
}
/* QnFT3q */
function helper211(arg1) {
  const value2 =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=`~[]{};:\"',<.>/?";
  let value3 = "";
  const value4 = arg1 * 1024;
  for (let index2 = 0; index2 < value4; index2++) {
    const value5 = Math.floor(Math.random() * value2.length);
    value3 += value2[value5];
  }
  return value3;
}
/* sS2Ayf */
function helper212(arg1, arg2, arg3, arg4) {
  let value2 = arg1 * 1000;
  let value3 = arg2 * 1000;
  if (arg3 === "mins") {
    value2 *= 60;
  } else {
    if (arg3 === "hrs") {
      value2 *= helper073("e91yGyJ", 60, 60);
    }
  }
  if (arg4 === "mins") {
    value3 *= 60;
  } else {
    if (arg4 === "hrs") {
      value3 *= helper073("e91yGyJ", 60, 60);
    }
  }
  const value4 = Math.floor(Math.random() * (value3 - value2 + 1)) + value2;
  return value4;
}
/* WRUIcJp → bq2xMz */
async function helper213(arg1) {
  if (arg1 && typeof arg1 === "object") return arg1;
  try {
    return await JSON.parse(arg1);
  } catch (error2) {
    return false;
  }
}
const state214 = ["edgenuity:", "edmentum:"],
  state215 = new Set(["nexusBetaChannel", "ownedBackendSessionsV1"]);
/* Hl8ZPm */
function helper216(arg1, arg2) {
  const value2 = "" + arg1 + ":",
    value3 = "" + value2 + "__nsMigrated",
    handler = (arg12) => {
      return state214.some((item) => {
        return arg12.startsWith(item);
      });
    },
    handler2 = (arg12) => {
      return state215.has(arg12) ? arg12 : value2 + arg12;
    };
  try {
    if (!arg2.getValue(value3, false)) {
      for (const item of arg2.listValues()) {
        if (handler(item) || state215.has(item)) {
          continue;
        }
        const value4 = value2 + item;
        if (arg2.getValue(value4, undefined) === undefined) {
          arg2.setValue(value4, arg2.getValue(item, undefined));
        }
      }
      arg2.setValue(value3, true);
    }
  } catch {}
  const handler3 = (arg12, arg22) => {
      return arg2.getValue(handler2(arg12), arg22);
    },
    handler4 = (arg12, arg22) => {
      return arg2.setValue(handler2(arg12), arg22);
    },
    handler5 = () => {
      return arg2
        .listValues()
        .filter((item) => {
          return item.startsWith(value2);
        })
        .map((item) => {
          return item.slice(value2.length);
        })
        .filter((item) => {
          return item !== "__nsMigrated";
        });
    },
    handler6 = (arg12, arg22) => {
      return arg2.addValueChangeListener(handler2(arg12), arg22);
    };
  return {
    GM_getValue: handler3,
    GM_setValue: handler4,
    GM_listValues: handler5,
    GM_addValueChangeListener: handler6,
  };
}
class MenuPosition {
  constructor(arg1, arg2, arg3, arg4 = helper208("collapseButton")) {
    this.ctx = arg1;
    this.menu = arg2;
    this.header = arg3;
    this.collapseButton = arg4;
    this.state = {
      isDragging: false,
      offsetX: 0,
      offsetY: 0,
    };
    this.self = this;
    this.initialize();
  }
  initialize() {
    this.loadState();
    this.attachEventListeners();
    this.handleResize();
    const value2 = this.self;
    (0, globalThis.requestAnimationFrame)(function (...args) {
      var options2 = {
        get _IFrBzR() {
          return value2;
        },
      };
      return helper185(args, options2);
    });
  }
  clampPosition(arg1, arg2) {
    const bounds = this.menu.getBoundingClientRect(),
      value2 = bounds.width || this.menu.offsetWidth || 300,
      value3 = bounds.height || this.menu.offsetHeight || 400,
      value4 = Math.max(0, window.innerWidth - value2),
      value5 = Math.max(0, window.innerHeight - value3);
    return {
      left: Math.max(0, Math.min(arg1, value4)),
      top: Math.max(0, Math.min(arg2, value5)),
    };
  }
  enforceVisibility() {
    const value2 = parseInt(this.menu.style.left, 10) || 0,
      value3 = parseInt(this.menu.style.top, 10) || 0,
      value4 = this.clampPosition(value2, value3);
    if (value4.left !== value2 || value4.top !== value3) {
      this.menu.style.left = "" + value4.left + "px";
      this.menu.style.top = "" + value4.top + "px";
      this.ctx.GM_setValue("menuLeft", value4.left);
      this.ctx.GM_setValue("menuTop", value4.top);
    }
  }
  loadState() {
    let value2 = this.self,
      value3 = this.ctx.GM_getValue("menuLeft", 0),
      value4 = this.ctx.GM_getValue("menuTop", 0);
    this.menu.style.left = "" + value3 + "px";
    this.menu.style.top = "" + value4 + "px";
    this.ctx.GM_addValueChangeListener("menuLeft", function (...args) {
      var options2 = {
        get NSnDMFo() {
          return value2;
        },
        set NSnDMFo(arg1) {
          value2 = arg1;
        },
      };
      return helper184(args, options2);
    });
    this.ctx.GM_addValueChangeListener("menuTop", function (...args) {
      var options2 = {
        get dxnQdXs() {
          return value2;
        },
        set dxnQdXs(arg1) {
          value2 = arg1;
        },
      };
      return helper183(args, options2);
    });
    const value5 = this.ctx.GM_getValue("menuCollapsed", false);
    this.menu.classList.toggle("collapsed", value5);
    this.collapseButton.innerHTML = '<i class="fas fa-chevron-' + (value5 ? "right" : "left") + '"></i>';
    this.ctx.GM_addValueChangeListener("menuCollapsed", function (...args) {
      var options2 = {
        get vup0GSl() {
          return value2;
        },
        set vup0GSl(arg1) {
          value2 = arg1;
        },
      };
      return helper182(args, options2);
    });
    const value6 = this.ctx.GM_getValue("menuHidden", false);
    this.menu.style.display = value6 ? "none" : "";
    this.ctx.GM_addValueChangeListener("menuHidden", function (...args) {
      var options2 = {
        get _phclw9() {
          return value2;
        },
        set _phclw9(arg1) {
          value2 = arg1;
        },
      };
      return helper181(args, options2);
    });
  }
  attachEventListeners() {
    let value2 = this.self;
    mountEdgyx(this.menu,(left,top)=>{this.ctx.GM_setValue("menuLeft",left);this.ctx.GM_setValue("menuTop",top);});
    mountCourseProgress(this.menu,this.ctx);
    mountSessionLink(this.menu,this.ctx,()=>{
      const snapshot=readEdgeExProgress(document,window.location.href);
      const current=snapshot?.activities.find(activity=>activity.id===snapshot.current);
      const activity=document.getElementById('activity-title')?.textContent?.trim()||
        current?.title||
        (window.location.hostname.includes('core.learn.edgenuity.com')?helper397():null);
      return {enrollment:snapshot?.enrollmentId??null,course:snapshot?.title??helper395(),activity:activity??null};
    });
    this.collapseButton.addEventListener("click", function (...event2) {
      var options2 = {
        get ENwTVi() {
          return value2;
        },
        set ENwTVi(arg1) {
          value2 = arg1;
        },
      };
      return helper174(event2, options2);
    });
    this.menu.addEventListener("click", function (...event2) {
      var options2 = {
        get HrKlQP() {
          return value2;
        },
      };
      return helper173(event2, options2);
    });
  }
  handleMouseDown(arg1) {
    if (arg1.target?.closest(".collapse-button, .settings, .tab-button")) {
      return;
    }
    this.startDrag(arg1.clientX, arg1.clientY);
  }
  handleTouchStart(arg1) {
    if (arg1.target?.closest(".collapse-button, .settings, .tab-button")) {
      return;
    }
    const value2 = arg1.touches[0];
    this.startDrag(value2.clientX, value2.clientY);
  }
  handleMouseMove(arg1) {
    this.moveDrag(arg1.clientX, arg1.clientY);
  }
  handleTouchMove(arg1) {
    if (!this.state.isDragging) {
      return;
    }
    arg1.preventDefault();
    const value2 = arg1.touches[0];
    this.moveDrag(value2.clientX, value2.clientY);
  }
  startDrag(arg1, arg2) {
    this.state.isDragging = true;
    const bounds = this.menu.getBoundingClientRect();
    this.state.offsetX = arg1 - bounds.left;
    this.state.offsetY = arg2 - bounds.top;
    this.menu.style.transition = "none";
    document.body.style.userSelect = "none";
    document.body.style.overflow = "hidden";
  }
  moveDrag(arg1, arg2) {
    if (!this.state.isDragging) {
      return;
    }
    const value2 = arg1 - this.state.offsetX,
      value3 = arg2 - this.state.offsetY,
      value4 = this.clampPosition(value2, value3);
    this.menu.style.left = "" + value4.left + "px";
    this.menu.style.top = "" + value4.top + "px";
  }
  endDrag() {
    if (!this.state.isDragging) {
      return;
    }
    this.state.isDragging = false;
    document.body.style.userSelect = "auto";
    document.body.style.overflow = "";
    this.menu.style.transition = "";
    this.ctx.GM_setValue("menuLeft", parseInt(this.menu.style.left, 10));
    this.ctx.GM_setValue("menuTop", parseInt(this.menu.style.top, 10));
  }
  handleResize() {
    const value2 = this.self;
    window.addEventListener("resize", function (...event2) {
      var options2 = {
        get WlSLlud() {
          return value2;
        },
      };
      return helper172(event2, options2);
    });
  }
  addRipple(...args) {
    var options2 = {
      INyMMa(...args2) {
        return helper171(...args2);
      },
    };
    return helper170(args, options2);
  }
}
class FeatureSettings {
  constructor(arg1, arg2, arg3) {
    this.ctx = arg1;
    this.menu = arg2;
    this.platform = arg3;
    this.self = this;
    this.initialize();
  }
  initialize() {
    this.setupFeatureToggles();
    this.setupGradeRangeInputs();
    this.setupVideoControlsInputs();
    this.setupDelayInputs();
    this.setupAllOptionElements();
    this.setupFeatureListeners();
    if (this.platform === "edgenuity" && !window.location.href.includes("student.ex.edgenuity")) {
      this.disableFeature("videoControlsFeature", "This feature only works on EdgeEx");
    }
    if (this.platform === "edgenuity" && window.location.href.includes("student.ex.edgenuity")) {
      this.disableFeature("autoNotesFeature", "Temporarily disabled on EdgeEx");
    }
  }
  setupFeatureToggles() {
    const value2 = this.self;
    this.menu.querySelectorAll(".feature").forEach(function (...item) {
      var options2 = {
        get Ki0Ouh() {
          return value2;
        },
        wCzyCIG(...args) {
          return helper169(...args);
        },
      };
      return helper168(item, options2);
    });
  }
  setupGradeRangeInputs() {
    let value2 = this.self,
      autoAssessmentMinGradeRangeElement = this.menu.querySelector("#autoAssessmentMinGradeRange"),
      autoAssessmentMaxGradeRangeElement = this.menu.querySelector("#autoAssessmentMaxGradeRange");
    if (!autoAssessmentMinGradeRangeElement || !autoAssessmentMaxGradeRangeElement) {
      return;
    }
    const value3 = this.ctx.GM_getValue("autoAssessmentMinGradeRange", "0%"),
      value4 = this.ctx.GM_getValue("autoAssessmentMaxGradeRange", "100%");
    autoAssessmentMinGradeRangeElement.value = String(value3);
    autoAssessmentMaxGradeRangeElement.value = String(value4);
    const handler = function (...args) {
      var options2 = {
        get Ygepr8() {
          return value2;
        },
        get doUJzc() {
          return autoAssessmentMinGradeRangeElement;
        },
        set doUJzc(arg1) {
          autoAssessmentMinGradeRangeElement = arg1;
        },
        get kewIk_k() {
          return autoAssessmentMaxGradeRangeElement;
        },
        I4NYsb(...args2) {
          return helper167(...args2);
        },
        vaLSSUw(...args2) {
          return helper166(...args2);
        },
        n1yn_e(...args2) {
          return helper165(...args2);
        },
      };
      return helper164(args, options2);
    };
    handler(autoAssessmentMinGradeRangeElement, "autoAssessmentMinGradeRange");
    handler(autoAssessmentMaxGradeRangeElement, "autoAssessmentMaxGradeRange");
  }
  setupVideoControlsInputs() {
    let value2 = this.self,
      videoControlsSkipperElement = this.menu.querySelector("#videoControlsSkipper"),
      videoControlsSpeedElement = this.menu.querySelector("#videoControlsSpeed"),
      videoControlsSpeedContainerElement = this.menu.querySelector("#videoControlsSpeedContainer");
    if (!videoControlsSkipperElement || !videoControlsSpeedElement) {
      return;
    }
    const value3 = this.ctx.GM_getValue("skipVideosExFeature", false),
      value4 = this.ctx.GM_getValue("videoControlsSkipper", null);
    value4 === null && value3
      ? (this.ctx.GM_setValue("videoControlsSkipper", "enabled"),
        this.ctx.GM_setValue("videoControlsFeature", true),
        (videoControlsSkipperElement.value = "enabled"))
      : (videoControlsSkipperElement.value = this.ctx.GM_getValue("videoControlsSkipper", "disabled"));
    const value5 = this.ctx.GM_getValue("videoControlsSpeed", "100%");
    videoControlsSpeedElement.value = String(value5);
    const handler = function (...args) {
      var options2 = {
        get KCcQYt() {
          return videoControlsSkipperElement;
        },
        get WTywh1u() {
          return videoControlsSpeedElement;
        },
        set WTywh1u(arg1) {
          videoControlsSpeedElement = arg1;
        },
        get OMqOdx1() {
          return videoControlsSpeedContainerElement;
        },
        set OMqOdx1(arg1) {
          videoControlsSpeedContainerElement = arg1;
        },
      };
      return helper163(args, options2);
    };
    handler();
    videoControlsSkipperElement.addEventListener("change", function (...event2) {
      var options2 = {
        get NiWWSFU() {
          return value2;
        },
        get SGKnp4t() {
          return videoControlsSkipperElement;
        },
        RN7lFN(...args) {
          return handler(...args);
        },
      };
      return helper162(event2, options2);
    });
    videoControlsSpeedElement.addEventListener("focus", function (...event2) {
      var options2 = {
        get wUpYYIE() {
          return videoControlsSpeedElement;
        },
        set wUpYYIE(arg1) {
          videoControlsSpeedElement = arg1;
        },
      };
      return helper161(event2, options2);
    });
    videoControlsSpeedElement.addEventListener("blur", function (...event2) {
      var options2 = {
        get actoRG() {
          return videoControlsSpeedElement;
        },
        set actoRG(arg1) {
          videoControlsSpeedElement = arg1;
        },
        get OQs74Q() {
          return value2;
        },
      };
      return helper160(event2, options2);
    });
  }
  setupDelayInputs() {
    let value2 = this.self,
      autoAdvanceDelayActivityTypeElement = this.menu.querySelector("#autoAdvanceDelayActivityType"),
      autoAdvanceMinDelayElement = this.menu.querySelector("#autoAdvanceMinDelay"),
      autoAdvanceMaxDelayElement = this.menu.querySelector("#autoAdvanceMaxDelay"),
      autoAdvanceMinDelayTimeElement = this.menu.querySelector("#autoAdvanceMinDelayTime"),
      autoAdvanceMaxDelayTimeElement = this.menu.querySelector("#autoAdvanceMaxDelayTime");
    if (autoAdvanceDelayActivityTypeElement) {
      autoAdvanceDelayActivityTypeElement.addEventListener("change", function (...event2) {
        var options2 = {
          get ubja7p() {
            return value2;
          },
          get FE9NjS() {
            return autoAdvanceMinDelayElement;
          },
          set FE9NjS(arg1) {
            autoAdvanceMinDelayElement = arg1;
          },
          get uFvkqUx() {
            return autoAdvanceMaxDelayElement;
          },
          set uFvkqUx(arg1) {
            autoAdvanceMaxDelayElement = arg1;
          },
          get qQDoFB9() {
            return autoAdvanceMinDelayTimeElement;
          },
          set qQDoFB9(arg1) {
            autoAdvanceMinDelayTimeElement = arg1;
          },
          get C13uWF() {
            return autoAdvanceMaxDelayTimeElement;
          },
          set C13uWF(arg1) {
            autoAdvanceMaxDelayTimeElement = arg1;
          },
        };
        return helper159(event2, options2);
      });
    }
    let autoSubmitDelayActivityTypeElement = this.menu.querySelector("#autoSubmitDelayActivityType"),
      autoSubmitMinDelayElement = this.menu.querySelector("#autoSubmitMinDelay"),
      autoSubmitMaxDelayElement = this.menu.querySelector("#autoSubmitMaxDelay"),
      autoSubmitMinDelayTimeElement = this.menu.querySelector("#autoSubmitMinDelayTime"),
      autoSubmitMaxDelayTimeElement = this.menu.querySelector("#autoSubmitMaxDelayTime");
    if (autoSubmitDelayActivityTypeElement) {
      autoSubmitDelayActivityTypeElement.addEventListener("change", function (...event2) {
        var options2 = {
          get pXnea_6() {
            return value2;
          },
          get FngI4X() {
            return autoSubmitMinDelayElement;
          },
          set FngI4X(arg1) {
            autoSubmitMinDelayElement = arg1;
          },
          get zKOP9f() {
            return autoSubmitMaxDelayElement;
          },
          set zKOP9f(arg1) {
            autoSubmitMaxDelayElement = arg1;
          },
          get PGVECE() {
            return autoSubmitMinDelayTimeElement;
          },
          set PGVECE(arg1) {
            autoSubmitMinDelayTimeElement = arg1;
          },
          get au0dd2S() {
            return autoSubmitMaxDelayTimeElement;
          },
          set au0dd2S(arg1) {
            autoSubmitMaxDelayTimeElement = arg1;
          },
        };
        return helper158(event2, options2);
      });
    }
    const autoAdvanceDelaysElement = this.menu.querySelector("#autoAdvanceDelays"),
      autoSubmitDelaysElement = this.menu.querySelector("#autoSubmitDelays"),
      filtered = [
        ...(autoAdvanceDelaysElement ? Array.from(autoAdvanceDelaysElement.children) : []),
        ...(autoSubmitDelaysElement ? Array.from(autoSubmitDelaysElement.children) : []),
      ].filter(function (...item) {
        var options2 = {};
        return helper157(item, options2);
      });
    filtered.forEach(function (...item) {
      var options2 = {
        pNTbrEW(...args) {
          return helper188(...args);
        },
        ZSpcNt1(...args) {
          return helper156(...args);
        },
      };
      return helper155(item, options2);
    });
  }
  setupAllOptionElements() {
    const value2 = this.self,
      featuresElement = this.menu.querySelector("#features");
    if (!featuresElement) {
      return;
    }
    const autoAdvanceDelayActivityTypeElement = this.menu.querySelector("#autoAdvanceDelayActivityType"),
      autoSubmitDelayActivityTypeElement = this.menu.querySelector("#autoSubmitDelayActivityType"),
      filtered = Array.from(featuresElement.querySelectorAll("*")).filter(function (...item) {
        var options2 = {};
        return helper154(item, options2);
      });
    filtered.forEach(function (...item) {
      var options2 = {
        get P0XchT() {
          return autoAdvanceDelayActivityTypeElement;
        },
        get _v048k() {
          return autoSubmitDelayActivityTypeElement;
        },
        get gdtHJsO() {
          return value2;
        },
        TUUMvJ(...args) {
          return helper188(...args);
        },
        AivqZnL(...args) {
          return helper153(...args);
        },
      };
      return helper152(item, options2);
    });
  }
  setupFeatureListeners() {
    const value2 = this.self;
    this.menu.querySelectorAll(".feature").forEach(function (...item) {
      var options2 = {
        get HZdS82() {
          return value2;
        },
        g5LzaX(...args) {
          return helper188(...args);
        },
        DMOQ78k(...args) {
          return helper151(...args);
        },
      };
      return helper150(item, options2);
    });
    this.menu.querySelectorAll(".select").forEach(function (...item) {
      var options2 = {
        get v1YrRXI() {
          return value2;
        },
        VvnncGP(...args) {
          return helper188(...args);
        },
        pC7DeZ0(...args) {
          return helper149(...args);
        },
      };
      return helper148(item, options2);
    });
    let autoAssessmentMinGradeRangeElement = this.menu.querySelector("#autoAssessmentMinGradeRange"),
      autoAssessmentMaxGradeRangeElement = this.menu.querySelector("#autoAssessmentMaxGradeRange");
    if (autoAssessmentMinGradeRangeElement) {
      this.ctx.GM_addValueChangeListener("autoAssessmentMinGradeRange", function (...args) {
        var options2 = {
          get QhzbO5W() {
            return autoAssessmentMinGradeRangeElement;
          },
          set QhzbO5W(arg1) {
            autoAssessmentMinGradeRangeElement = arg1;
          },
        };
        return helper147(args, options2);
      });
    }
    if (autoAssessmentMaxGradeRangeElement) {
      this.ctx.GM_addValueChangeListener("autoAssessmentMaxGradeRange", function (...args) {
        var options2 = {
          get JR1l64() {
            return autoAssessmentMaxGradeRangeElement;
          },
          set JR1l64(arg1) {
            autoAssessmentMaxGradeRangeElement = arg1;
          },
        };
        return helper146(args, options2);
      });
    }
    this.setupDelayListeners("autoAdvanceMinDelay", "autoAdvanceMaxDelay");
    this.setupDelayListeners("autoSubmitMinDelay", "autoSubmitMaxDelay");
    this.ctx.GM_addValueChangeListener("censorPrivateInfoFeature", function (...args) {
      var options2 = {
        get XLA2sN() {
          return value2;
        },
      };
      return helper145(args, options2);
    });
    this.ctx.GM_addValueChangeListener("autoWriteFeature", function (...args) {
      var options2 = {
        get PFZhn6f() {
          return SharedState;
        },
      };
      return helper144(args, options2);
    });
  }
  setupDelayListeners(arg1, arg2) {
    let element2 = this.menu.querySelector("#" + arg1),
      element3 = this.menu.querySelector("#" + arg2);
    if (!element2 || !element3) {
      return;
    }
    this.ctx.GM_addValueChangeListener(arg1, function (...args) {
      var options2 = {
        get FwOdRDK() {
          return element2;
        },
        set FwOdRDK(arg12) {
          element2 = arg12;
        },
        get ZeloG5() {
          return element3;
        },
      };
      return helper143(args, options2);
    });
    this.ctx.GM_addValueChangeListener(arg2, function (...args) {
      var options2 = {
        get xq2hLm() {
          return element3;
        },
        set xq2hLm(arg12) {
          element3 = arg12;
        },
        get aLyPtvG() {
          return element2;
        },
      };
      return helper142(args, options2);
    });
  }
  removeCensoring(...args) {
    var options2 = {
      eImobhL(...args2) {
        return helper188(...args2);
      },
      jMIlob(...args2) {
        return helper141(...args2);
      },
      XVOw9et(...args2) {
        return helper140(...args2);
      },
    };
    return helper139(args, options2);
  }
  disableFeature(...args) {
    var options2 = {
      LO9qMm(...args2) {
        return helper188(...args2);
      },
      vDZwPV(...args2) {
        return helper138(...args2);
      },
      Ekd2IsN(...args2) {
        return helper137(...args2);
      },
    };
    return helper136(args, options2);
  }
}
/* Nabjtc → QyrnaA */
async function createOverlay(context2, arg1, arg2, arg3) {
  const value2 = await getFeaturesMarkup(context2),
    value3 = helper219(arg2.isService),
    value4 = helper220(arg2.version, arg1);
  return (
    `
    <div class="nexus-overlay" id="nexus-overlay" style="display: none;"></div>
    <div class="menu" id="nexusmenu">
      <div class="menu-header" id="menuHeader">
        <div style="display: flex; align-items: center">
          <img src="` +
    (context2.customBackend?.logoUrl || context2.baseURL + "/static/logo.png") + `" alt="Logo" class="logo" />
          <div class="header-info">
            <div class="header-text">Edgyx</div>
            <p class="expiration-text">` +
    (arg2.isService ? "Service key" : "Key") +
    " expires <b>" +
    arg3.mmddyyyy +
    "</b> at <b>" +
    arg3.hhmmpm +
    `</b></p>
          </div>
        </div>
        <button class="collapse-button" id="collapseButton" title="Collapse Menu">
          <i class="fas fa-chevron-left"></i>
        </button>
      </div>
      <!-- Tabs Navigation -->
      <div class="tabs" id="tabs">
        <button class="tab-button active" data-tab="features">Features</button>
        <button class="tab-button" data-tab="settings">Settings</button>
        <button class="tab-button" data-tab="about">About</button>
      </div>
      <!-- Tabs Content -->
      <div class="menu-content" id="menuContent">
        ` +
    value2 +
    "\n        " +
    value3 +
    "\n        " +
    value4 +
    `
      </div>
      <div class="menu-footer" id="menuFooter">
        <div class="theme-toggle">
          <i class="fas fa-moon"></i> Light/Dark Mode
        </div>
        <a class="support" href="` +
    config.SUPPORT_URL +
    `" target="_blank" rel="noopener noreferrer">
          <i class="fas fa-life-ring"></i> Support
        </a>
      </div>
    </div>
    <dialog class="nexusmodal" id="nexusmodal">
      <div class="nexusmodal-header">
        <h2 id="nexusmodal-title">Title</h2>
        <button class="nexusmodal-close-button" aria-label="Close modal">&times;</button>
      </div>
      <div class="nexusmodal-content">
        <p id="nexusmodal-content">Content.</p>
      </div>
      <div class="nexusmodal-buttons">
        <button id="nexusmodal-yes" class="nexusmodal-button">Yes</button>
        <button id="nexusmodal-no" class="nexusmodal-button">No</button>
      </div>
    </dialog>
    <div class="nexustoast-container">
      <div class="nexustoast" data-logo-url="` +
    (context2.customBackend?.logoUrl || context2.baseURL + "/static/logo.png") + '">\n        <div class="nexustoast-icon">\n          <img src="' +
    (context2.customBackend?.logoUrl || context2.baseURL + "/static/logo.png") + `" alt="Nexus" class="nexustoast-logo" />
        </div>
        <span class="nexustoast-message">Generating AI response...</span>
        <button class="toast-close">&times;</button>
      </div>
    </div>
  `
  );
}
/* bLPLpx7 → K0cGvZ */
async function getFeaturesMarkup(context2, options2) {
  if (context2.customBackend) return context2.customBackend.asset("features.html");
  const value2 = await fetch("" + context2.baseURL + "/static/" + "features" + ".html").then((arg1) => {
    return arg1.text();
  });
  return value2;
}
/* mJHYRXe */
function helper219(arg1) {
  return (
    `
    <div class="tab-content" id="settings" style="display: none">
      <!-- Appearance Section -->
      <div class="settings-section">
        <div class="settings-section-header">
          <i class="fas fa-palette"></i>
          <span>Appearance</span>
        </div>
        <div class="settings-section-content">
          <div class="settings-row">
            <label class="settings-row-label">Theme</label>
            <select id="menuTheme" class="settings-select">
              <option selected>Blue</option>
              <option>Red</option>
              <option>Green</option>
              <option>Purple</option>
              <option>Orange</option>
              <option>Teal</option>
              <option>Yellow</option>
              <option>Pink</option>
              <option>Indigo</option>
              <option>Rose</option>
              <option>Emerald</option>
              <option>Amber</option>
              <option>Slate</option>
              <option>Nord</option>
              <option>Cyber</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Configurations Section -->
      <div class="settings-section">
        <div class="settings-section-header">
          <i class="fas fa-sliders-h"></i>
          <span>Profiles</span>
        </div>
        <div class="settings-section-content">
          <!-- Config List -->
          <div class="config-manager">
            <div class="config-list" id="configList">
              <!-- Configs will be populated here -->
            </div>
            <div class="config-actions">
              <button class="config-btn config-btn-primary" id="newConfigBtn" title="Create new config from current settings">
                <i class="fas fa-plus"></i> New
              </button>
              <button class="config-btn" id="importConfigBtn" title="Import config from file">
                <i class="fas fa-file-import"></i> Import
                <input type="file" id="loadConfigsFile" accept=".json" style="display: none;" />
              </button>
              <button class="config-btn" id="exportConfigBtn" title="Export current config">
                <i class="fas fa-file-export"></i> Export
              </button>
            </div>
          </div>
          <!-- Preset Configs -->
          <div class="config-presets">
            <label class="settings-row-label" style="margin-bottom: 8px;">Starting presets</label>
            <div class="preset-buttons">
              <button class="preset-btn" data-preset="speed" title="Maximum speed, all auto features enabled">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--pop)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5l7 7-7 7M13 5l7 7-7 7"/></svg> Sprint
              </button>
              <button class="preset-btn" data-preset="balanced" title="Balanced settings with delays">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--pop)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18a10 10 0 1 1 18 0H3Zm9-4 5-6M6 12h1m5-6v1m5 5h1"/></svg> Cruise
              </button>
              <button class="preset-btn" data-preset="stealth" title="Conservative settings, longer delays">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--pop)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6ZM17 10h2a3 3 0 0 1 0 6h-2M7 3v2m5-2v2"/></svg> Relaxed
              </button>
              <button class="preset-btn" data-preset="minimal" title="Only essential features">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--pop)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 17l2 2 5-5"/></svg> Essentials
              </button>
            </div>
          </div>
        </div>
      </div>

      ` +
    (arg1
      ? `
      <!-- Service Key Section -->
      <div class="settings-section">
        <div class="settings-section-header">
          <i class="fas fa-key"></i>
          <span>Service Key</span>
        </div>
        <div class="settings-section-content">
          <button class="config-btn config-btn-danger" id="removeServiceKey">
            <i class="fas fa-trash"></i> Remove Service Key
          </button>
        </div>
      </div>
      `
      : "") +
    `

      <!-- Shortcuts Section -->
      <div class="settings-section">
        <div class="settings-section-header">
          <i class="fas fa-keyboard"></i>
          <span>Keyboard Shortcuts</span>
        </div>
        <div class="settings-section-content">
          <div class="shortcut-row">
            <span class="shortcut-label">Kill Switch</span>
            <span class="shortcut-keys"><kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>A</kbd></span>
          </div>
          <div class="shortcut-row">
            <span class="shortcut-label">Hide Menu</span>
            <span class="shortcut-keys"><kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>D</kbd></span>
          </div>
        </div>
      </div>
    </div>
  `
  );
}
/* CuVluky */
function helper220(arg1, arg2) {
  const value2 = arg2.charAt(0).toUpperCase() + arg2.slice(1);
  return (
    `
    <div class="tab-content" id="about" style="display: none">
      <!-- Branding Section -->
      <div class="about-hero">
        <div class="about-logo-container">
          <i class="fas fa-bolt about-logo-icon"></i>
        </div>
        <div class="about-title">Edgyx</div>
        <div class="about-tagline">Browser tools for ` +
    value2 +
    `</div>
        <div class="about-version">
          <span class="version-badge">v` +
    arg1 +
    `</span>
        </div>
      </div>

      <!-- Resources -->
      <div class="settings-section">
        <div class="settings-section-header">
          <i class="fas fa-link"></i>
          <span>Quick Links</span>
        </div>
        <div class="settings-section-content">
          <div class="about-links">
            <a href="` +
    "https://edgyx.net/download/" + `" target="_blank" rel="noopener noreferrer" class="about-link">
              <i class="fab fa-discord"></i>
              <span>Setup help</span>
              <i class="fas fa-external-link-alt about-link-arrow"></i>
            </a>
            <a href="` +
    "https://edgyx.net/" + `" target="_blank" rel="noopener noreferrer" class="about-link">
              <i class="fas fa-globe"></i>
              <span>Official Website</span>
              <i class="fas fa-external-link-alt about-link-arrow"></i>
            </a>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="about-footer">
        <span>Made by Skyme</span>
      </div>
    </div>
  `
  );
}

/* hQjJEb */
function helper221() {
  const nexustoastElement = document.querySelector(".nexustoast"),
    toastCloseElement = document.querySelector(".toast-close");
  if (!nexustoastElement || !toastCloseElement) {
    return;
  }
  toastCloseElement.addEventListener("click", () => {
    nexustoastElement.classList.remove("toast-show");
  });
}
/* CukeDKe → M6E46Lk */
function showToast(message,duration=3000,kind="default"){
  renderEdgyxToast(document.querySelector(".nexustoast"),message,duration,kind);
}
/* z_ik2R */
function helper222(arg1) {
  const nexustoastElement = document.querySelector(".nexustoast");
  if (!nexustoastElement) {
    return;
  }
  const nexustoastMessageElement = nexustoastElement.querySelector(".nexustoast-message");
  if (nexustoastMessageElement) {
    nexustoastMessageElement.textContent = arg1;
  }
}
/* BUGh1Sy */
function helper223() {
  const nexustoastElement = document.querySelector(".nexustoast");
  if (!nexustoastElement) {
    return;
  }
  nexustoastElement.classList.remove("toast-show");
}
/* ZUChZdX */
function helper224() {
  const nexusmodalElement = document.querySelector("#nexusmodal"),
    nexusmodalCloseButtonElement = document.querySelector(".nexusmodal-close-button");
  if (!nexusmodalElement || !nexusmodalCloseButtonElement) {
    return;
  }
  nexusmodalElement.addEventListener("click", (event2) => {
    if (event2.target === nexusmodalElement) {
      nexusmodalElement.classList.remove("modal--show");
    }
  });
  nexusmodalCloseButtonElement.addEventListener("click", () => {
    nexusmodalElement.classList.remove("modal--show");
  });
  nexusmodalElement.addEventListener("transitionend", (event2) => {
    const value2 = event2;
    if (value2.propertyName === "opacity" && !nexusmodalElement.classList.contains("modal--show")) {
      nexusmodalElement.close();
    }
  });
}
/* L1mMBMv → WEkc1F */
function showModal(title2, content2, actions = []) {
  const nexusmodalElement = document.getElementById("nexusmodal"),
    nexusmodalTitleElement = document.getElementById("nexusmodal-title"),
    nexusmodalContentElement = document.getElementById("nexusmodal-content");
  if (!nexusmodalElement || !nexusmodalTitleElement || !nexusmodalContentElement) {
    return;
  }
  let nexusmodalButtonsElement = document.querySelector(".nexusmodal-buttons");
  nexusmodalTitleElement.textContent = title2;
  nexusmodalContentElement.innerHTML = content2;
  nexusmodalButtonsElement
    ? (nexusmodalButtonsElement.innerHTML = "")
    : ((nexusmodalButtonsElement = document.createElement("div")),
      (nexusmodalButtonsElement.className = "nexusmodal-buttons"),
      nexusmodalContentElement.appendChild(nexusmodalButtonsElement));
  actions.forEach(({ text: arg1, onClick: arg2, color: arg3 }) => {
    const buttonElement = document.createElement("button");
    buttonElement.className = "nexusmodal-button";
    if (arg3) {
      buttonElement.classList.add("nexusmodal-button--" + arg3);
    }
    buttonElement.textContent = arg1;
    if (typeof arg2 === "function") {
      buttonElement.addEventListener("click", arg2);
    }
    nexusmodalButtonsElement.appendChild(buttonElement);
  });
  nexusmodalElement.showModal();
  (0, globalThis.requestAnimationFrame)(() => {
    nexusmodalElement.classList.add("modal--show");
  });
}
class ThemeSettings {
  constructor(arg1, arg2) {
    this.ctx = arg1;
    this.menu = arg2;
    this.self = this;
    this.darkStyleSheet = document.getElementById("dark-mode-css");
    this.themeSelect = this.menu.querySelector("#menuTheme");
    this.themeToggle = this.menu.querySelector(".theme-toggle");
    this.initialize();
  }
  initialize() {
    this.loadDarkMode();
    this.loadTheme();
    this.setupListeners();
  }
  loadDarkMode() {
    const value2 = this.ctx.GM_getValue("darkModeEnabled", false);
    this.setDarkMode(value2);
  }
  loadTheme() {
    const value2 = this.ctx.GM_getValue("selectedTheme", "");
    if (value2) {
      this.themeSelect.value = value2;
      ThemeSettings.applyTheme(value2);
    }
  }
  setupListeners() {
    let value2 = this.self;
    this.themeToggle.addEventListener("click", function (...event2) {
      var options2 = {
        get N7pt7L() {
          return value2;
        },
      };
      return helper135(event2, options2);
    });
    this.themeSelect.addEventListener("change", function (...event2) {
      var options2 = {
        get mJWOrX() {
          return ThemeSettings;
        },
        get Yl544a() {
          return value2;
        },
      };
      return helper134(event2, options2);
    });
    this.ctx.GM_addValueChangeListener("darkModeEnabled", function (...args) {
      var options2 = {
        get EWrg7iD() {
          return value2;
        },
      };
      return helper133(args, options2);
    });
    this.ctx.GM_addValueChangeListener("selectedTheme", function (...args) {
      var options2 = {
        get a7fnJZP() {
          return value2;
        },
        set a7fnJZP(arg1) {
          value2 = arg1;
        },
        get IdxA22k() {
          return ThemeSettings;
        },
      };
      return helper132(args, options2);
    });
  }
  setDarkMode(arg1) {
    this.darkStyleSheet.disabled = !arg1;
    document.body.classList.toggle("dark-mode", arg1);
  }
  static applyTheme(...args) {
    var options2 = {};
    return helper131(args, options2);
  }
}
const state226 = new Set([
  "savedConfigs",
  "activeConfigId",
  "discordLoggingWebhookURL",
  "nexusAuthCache",
  "customLearnosityBackend",
  "ownedBackendSessionsV1",
  "dashboardMnemonic",
  "dashboardLogBuffer",
  "discordPingUserId",
]);
/* kkROxqW */
function helper227(arg1) {
  return state226.has(arg1);
}
const edgenuityPresets = {
  speed: {
    name: "Sprint",
    icon: "fa-bolt",
    description: "Maximum speed with all auto features enabled",
    settings: {
      autoAdvanceFeature: true,
      autoAdvanceSkipLocked: "true",
      autoAdvanceMuteVideos: "true",
      autoAdvanceShowTimer: "true",
      autoAdvanceDelayActivityType: "default",
      autoAdvanceMinDelay: "0",
      autoAdvanceMinDelayTime: "sec",
      autoAdvanceMaxDelay: "0",
      autoAdvanceMaxDelayTime: "sec",
      "autoAdvanceMinDelay-default": "0",
      "autoAdvanceMaxDelay-default": "0",
      "autoAdvanceMinDelayTime-default": "sec",
      "autoAdvanceMaxDelayTime-default": "sec",
      "autoAdvanceMinDelay-assignment": "0",
      "autoAdvanceMaxDelay-assignment": "0",
      "autoAdvanceMinDelayTime-assignment": "sec",
      "autoAdvanceMaxDelayTime-assignment": "sec",
      autoSubmitFeature: true,
      autoSubmitDelayActivityType: "vocabulary",
      autoSubmitMinDelay: 0,
      autoSubmitMinDelayTime: "sec",
      autoSubmitMaxDelay: 0,
      autoSubmitMaxDelayTime: "sec",
      autoNotesFeature: true,
      autoAssessmentFeature: true,
      autoAssessmentMethod: "regular",
      autoAssessmentMinGradeRange: "100%",
      autoAssessmentMaxGradeRange: "100%",
      autoAssessmentGuessUnknown: "ai",
      autoAssignmentFeature: true,
      autoAssignmentGuessUnknown: "ai",
      autoWriteFeature: true,
      autoWriteEssaysEnabled: false,
      autoWriteAiMethod: "aionly",
      autoWriteOnlineContentMethod: "keywords",
      autoInstructionFeature: true,
      autoProjectFeature: true,
      autoProjectMethod: "corruptedFile",
      skipLanguageFeature: true,
      skipLanguageSpeaking: "enabled",
      skipVideosExFeature: true,
      preventLogoutFeature: true,
      "autoSubmitMinDelay-quiz": "0",
      "autoSubmitMaxDelay-quiz": "0",
      "autoSubmitMinDelayTime-quiz": "mins",
      "autoSubmitMaxDelayTime-quiz": "mins",
      "autoSubmitMinDelay-test": "0",
      "autoSubmitMinDelayTime-test": "mins",
      "autoSubmitMaxDelay-test": "0",
      "autoSubmitMaxDelayTime-test": "mins",
      "autoSubmitMinDelay-exam": "0",
      "autoSubmitMaxDelay-exam": "0",
      "autoSubmitMinDelayTime-exam": "mins",
      "autoSubmitMaxDelayTime-exam": "mins",
      "autoSubmitMinDelay-writing": "0",
      "autoSubmitMaxDelay-writing": "0",
      "autoSubmitMinDelayTime-writing": "mins",
      "autoSubmitMaxDelayTime-writing": "mins",
      "autoSubmitMinDelay-language": "0",
      "autoSubmitMinDelayTime-language": "mins",
      "autoSubmitMaxDelay-language": "0",
      "autoSubmitMaxDelayTime-language": "mins",
      "autoSubmitMinDelay-project": "0",
      "autoSubmitMaxDelay-project": "0",
      "autoSubmitMinDelayTime-project": "mins",
      "autoSubmitMaxDelayTime-project": "mins",
      "autoSubmitMinDelay-vocabulary": "0",
      "autoSubmitMaxDelay-vocabulary": "0",
      "autoSubmitMinDelay-instruction": "5",
      "autoSubmitMaxDelay-instruction": "10",
      "autoSubmitMinDelayTime-instruction": "sec",
      "autoSubmitMaxDelayTime-instruction": "sec",
      "autoSubmitMinDelay-assignment": "5",
      "autoSubmitMaxDelay-assignment": "10",
      "autoSubmitMinDelayTime-assignment": "sec",
      "autoSubmitMaxDelayTime-assignment": "sec",
      "autoAdvanceMinDelay-ungraded": "0",
      "autoAdvanceMaxDelay-ungraded": "0",
      "autoAdvanceMinDelayTime-ungraded": "sec",
      "autoAdvanceMaxDelayTime-ungraded": "sec",
      "autoSubmitMinDelayTime-vocabulary": "sec",
      "autoSubmitMaxDelayTime-vocabulary": "sec",
      videoControlsFeature: true,
      videoControlsSkipper: "enabled",
      videoControlsSpeed: "1000%",
    },
  },
  balanced: {
    name: "Cruise",
    icon: "fa-balance-scale",
    description: "Moderate settings with reasonable delays",
    settings: {
      autoAdvanceFeature: true,
      autoAdvanceSkipLocked: "true",
      autoAdvanceMuteVideos: "true",
      autoAdvanceShowTimer: "true",
      autoAdvanceDelayActivityType: "assignment",
      autoAdvanceMinDelay: "0",
      autoAdvanceMinDelayTime: "sec",
      autoAdvanceMaxDelay: "0",
      autoAdvanceMaxDelayTime: "sec",
      "autoAdvanceMinDelay-default": "0",
      "autoAdvanceMaxDelay-default": "0",
      "autoAdvanceMinDelayTime-default": "sec",
      "autoAdvanceMaxDelayTime-default": "sec",
      "autoAdvanceMinDelay-assignment": "10",
      "autoAdvanceMaxDelay-assignment": "15",
      "autoAdvanceMinDelayTime-assignment": "sec",
      "autoAdvanceMaxDelayTime-assignment": "sec",
      autoSubmitFeature: true,
      autoSubmitDelayActivityType: "vocabulary",
      autoSubmitMinDelay: 5,
      autoSubmitMinDelayTime: "sec",
      autoSubmitMaxDelay: 15,
      autoSubmitMaxDelayTime: "sec",
      autoNotesFeature: true,
      autoAssessmentFeature: true,
      autoAssessmentMethod: "regular",
      autoAssessmentMinGradeRange: "80%",
      autoAssessmentMaxGradeRange: "100%",
      autoAssessmentGuessUnknown: "ai",
      autoAssignmentFeature: true,
      autoAssignmentGuessUnknown: "ai",
      autoWriteFeature: true,
      autoWriteEssaysEnabled: false,
      autoWriteAiMethod: "aihumanize",
      autoWriteOnlineContentMethod: "ai",
      autoInstructionFeature: true,
      autoProjectFeature: false,
      autoProjectMethod: "corruptedFile",
      skipLanguageFeature: true,
      skipLanguageSpeaking: "enabled",
      skipVideosExFeature: false,
      preventLogoutFeature: true,
      "autoSubmitMinDelay-quiz": "7",
      "autoSubmitMaxDelay-quiz": "12",
      "autoSubmitMinDelayTime-quiz": "mins",
      "autoSubmitMaxDelayTime-quiz": "mins",
      "autoSubmitMinDelay-test": "22",
      "autoSubmitMinDelayTime-test": "mins",
      "autoSubmitMaxDelay-test": "28",
      "autoSubmitMaxDelayTime-test": "mins",
      "autoSubmitMinDelay-exam": "40",
      "autoSubmitMaxDelay-exam": "60",
      "autoSubmitMinDelayTime-exam": "mins",
      "autoSubmitMaxDelayTime-exam": "mins",
      "autoSubmitMinDelay-writing": "4",
      "autoSubmitMaxDelay-writing": "7",
      "autoSubmitMinDelayTime-writing": "mins",
      "autoSubmitMaxDelayTime-writing": "mins",
      "autoSubmitMinDelay-language": "1",
      "autoSubmitMinDelayTime-language": "mins",
      "autoSubmitMaxDelay-language": "2",
      "autoSubmitMaxDelayTime-language": "mins",
      "autoSubmitMinDelay-project": "0",
      "autoSubmitMaxDelay-project": "0",
      "autoSubmitMinDelayTime-project": "mins",
      "autoSubmitMaxDelayTime-project": "mins",
      "autoSubmitMinDelay-vocabulary": "5",
      "autoSubmitMaxDelay-vocabulary": "10",
      "autoSubmitMinDelay-instruction": "5",
      "autoSubmitMaxDelay-instruction": "10",
      "autoSubmitMinDelayTime-instruction": "sec",
      "autoSubmitMaxDelayTime-instruction": "sec",
      "autoSubmitMinDelay-assignment": "5",
      "autoSubmitMaxDelay-assignment": "10",
      "autoSubmitMinDelayTime-assignment": "sec",
      "autoSubmitMaxDelayTime-assignment": "sec",
      "autoAdvanceMinDelay-ungraded": "10",
      "autoAdvanceMaxDelay-ungraded": "15",
      "autoAdvanceMinDelayTime-ungraded": "sec",
      "autoAdvanceMaxDelayTime-ungraded": "sec",
      videoControlsFeature: true,
      videoControlsSkipper: "disabled",
      videoControlsSpeed: "125%",
    },
  },
  stealth: {
    name: "Relaxed",
    icon: "fa-user-secret",
    description: "Conservative settings with longer delays",
    settings: {
      autoAdvanceFeature: true,
      autoAdvanceSkipLocked: "true",
      autoAdvanceMuteVideos: "true",
      autoAdvanceShowTimer: "true",
      autoAdvanceDelayActivityType: "default",
      autoAdvanceMinDelay: "3",
      autoAdvanceMinDelayTime: "sec",
      autoAdvanceMaxDelay: "5",
      autoAdvanceMaxDelayTime: "sec",
      "autoAdvanceMinDelay-default": "3",
      "autoAdvanceMaxDelay-default": "5",
      "autoAdvanceMinDelayTime-default": "sec",
      "autoAdvanceMaxDelayTime-default": "sec",
      "autoAdvanceMinDelay-assignment": "15",
      "autoAdvanceMaxDelay-assignment": "20",
      "autoAdvanceMinDelayTime-assignment": "sec",
      "autoAdvanceMaxDelayTime-assignment": "sec",
      autoSubmitFeature: true,
      autoSubmitDelayActivityType: "vocabulary",
      autoSubmitMinDelay: 5,
      autoSubmitMinDelayTime: "sec",
      autoSubmitMaxDelay: 15,
      autoSubmitMaxDelayTime: "sec",
      autoNotesFeature: false,
      autoAssessmentFeature: true,
      autoAssessmentMethod: "regular",
      autoAssessmentMinGradeRange: "80%",
      autoAssessmentMaxGradeRange: "100%",
      autoAssessmentGuessUnknown: "ai",
      autoAssignmentFeature: true,
      autoAssignmentGuessUnknown: "ai",
      autoWriteFeature: false,
      autoWriteEssaysEnabled: false,
      autoWriteAiMethod: "aihumanize",
      autoWriteOnlineContentMethod: "ai",
      autoInstructionFeature: true,
      autoProjectFeature: false,
      autoProjectMethod: "corruptedFile",
      skipLanguageFeature: true,
      skipLanguageSpeaking: "disabled",
      skipVideosExFeature: false,
      preventLogoutFeature: true,
      "autoSubmitMinDelay-quiz": "10",
      "autoSubmitMaxDelay-quiz": "15",
      "autoSubmitMinDelayTime-quiz": "mins",
      "autoSubmitMaxDelayTime-quiz": "mins",
      "autoSubmitMinDelay-test": "25",
      "autoSubmitMinDelayTime-test": "mins",
      "autoSubmitMaxDelay-test": "30",
      "autoSubmitMaxDelayTime-test": "mins",
      "autoSubmitMinDelay-exam": "50",
      "autoSubmitMaxDelay-exam": "60",
      "autoSubmitMinDelayTime-exam": "mins",
      "autoSubmitMaxDelayTime-exam": "mins",
      "autoSubmitMinDelay-writing": "5",
      "autoSubmitMaxDelay-writing": "10",
      "autoSubmitMinDelayTime-writing": "mins",
      "autoSubmitMaxDelayTime-writing": "mins",
      "autoSubmitMinDelay-language": "90",
      "autoSubmitMinDelayTime-language": "sec",
      "autoSubmitMaxDelay-language": "120",
      "autoSubmitMaxDelayTime-language": "sec",
      "autoSubmitMinDelay-project": "0",
      "autoSubmitMaxDelay-project": "0",
      "autoSubmitMinDelayTime-project": "mins",
      "autoSubmitMaxDelayTime-project": "mins",
      "autoSubmitMinDelay-vocabulary": "10",
      "autoSubmitMaxDelay-vocabulary": "15",
      "autoSubmitMinDelay-instruction": "5",
      "autoSubmitMaxDelay-instruction": "10",
      "autoSubmitMinDelayTime-instruction": "sec",
      "autoSubmitMaxDelayTime-instruction": "sec",
      "autoSubmitMinDelay-assignment": "5",
      "autoSubmitMaxDelay-assignment": "10",
      "autoSubmitMinDelayTime-assignment": "sec",
      "autoSubmitMaxDelayTime-assignment": "sec",
      "autoAdvanceMinDelay-ungraded": "15",
      "autoAdvanceMaxDelay-ungraded": "20",
      "autoAdvanceMinDelayTime-ungraded": "sec",
      "autoAdvanceMaxDelayTime-ungraded": "sec",
      videoControlsFeature: false,
      videoControlsSkipper: "disabled",
      videoControlsSpeed: "100%",
    },
  },
  minimal: {
    name: "Essentials",
    icon: "fa-leaf",
    description: "Only essential features enabled",
    settings: {
      autoAdvanceFeature: false,
      autoSubmitFeature: false,
      autoInstructionFeature: true,
      autoNotesFeature: false,
      autoWriteFeature: false,
      autoProjectFeature: false,
      skipLanguageFeature: false,
      skipVideosExFeature: false,
      videoControlsFeature: false,
      autoAssessmentFeature: true,
      autoAssignmentFeature: true,
      preventLogoutFeature: false,
    },
  },
};
/* fGZB3s */
function helper228(arg1) {
  const options2 = {};
  for (const [pmc1q5, { min: Pc3K7d6, max: yukjjsI, unit: OpJYiKw }] of Object.entries(arg1)) {
    options2["autoSubmitMinDelay-" + pmc1q5] = String(Pc3K7d6);
    options2["autoSubmitMaxDelay-" + pmc1q5] = String(yukjjsI);
    options2["autoSubmitMinDelayTime-" + pmc1q5] = OpJYiKw;
    options2["autoSubmitMaxDelayTime-" + pmc1q5] = OpJYiKw;
  }
  return options2;
}
const edmentumPresets = {
    speed: {
      name: "Sprint",
      icon: "fa-bolt",
      description: "Everything on, zero delays \u2014 fastest completion",
      settings: {
        autoAnswerFeature: true,
        autoAdvanceFeature: true,
        autoTutorialFeature: true,
        autoDiscussionFeature: true,
        autoSubmitFeature: true,
        preventLogoutFeature: true,
        censorPrivateInfoFeature: false,
        autoAdvanceShowTimer: "true",
        autoAdvanceSkipGraded: false,
        autoAnswerRetryNotMastered: true,
        autoAssessmentMinGradeRange: "100%",
        autoAssessmentMaxGradeRange: "100%",
        "autoAdvanceMinDelay-default": "0",
        "autoAdvanceMaxDelay-default": "0",
        "autoAdvanceMinDelayTime-default": "sec",
        "autoAdvanceMaxDelayTime-default": "sec",
        ...helper228({
          assignment: {
            min: 0,
            max: 0,
            unit: "sec",
          },
          tutorial: {
            min: 0,
            max: 0,
            unit: "sec",
          },
          pretest: {
            min: 0,
            max: 0,
            unit: "sec",
          },
          masterytest: {
            min: 0,
            max: 0,
            unit: "sec",
          },
          posttest: {
            min: 0,
            max: 0,
            unit: "sec",
          },
          eoctest: {
            min: 0,
            max: 0,
            unit: "sec",
          },
          exam: {
            min: 0,
            max: 0,
            unit: "sec",
          },
          discussion: {
            min: 0,
            max: 0,
            unit: "sec",
          },
        }),
      },
    },
    balanced: {
      name: "Cruise",
      icon: "fa-balance-scale",
      description: "All on with reasonable delays; discussion off (risky)",
      settings: {
        autoAnswerFeature: true,
        autoAdvanceFeature: true,
        autoTutorialFeature: true,
        autoDiscussionFeature: false,
        autoSubmitFeature: true,
        preventLogoutFeature: true,
        censorPrivateInfoFeature: false,
        autoAdvanceShowTimer: "true",
        autoAdvanceSkipGraded: false,
        autoAnswerRetryNotMastered: true,
        autoAssessmentMinGradeRange: "80%",
        autoAssessmentMaxGradeRange: "100%",
        "autoAdvanceMinDelay-default": "5",
        "autoAdvanceMaxDelay-default": "10",
        "autoAdvanceMinDelayTime-default": "sec",
        "autoAdvanceMaxDelayTime-default": "sec",
        ...helper228({
          assignment: {
            min: 10,
            max: 20,
            unit: "sec",
          },
          tutorial: {
            min: 5,
            max: 10,
            unit: "sec",
          },
          pretest: {
            min: 3,
            max: 6,
            unit: "mins",
          },
          masterytest: {
            min: 8,
            max: 15,
            unit: "mins",
          },
          posttest: {
            min: 10,
            max: 20,
            unit: "mins",
          },
          eoctest: {
            min: 20,
            max: 35,
            unit: "mins",
          },
          exam: {
            min: 15,
            max: 30,
            unit: "mins",
          },
          discussion: {
            min: 1,
            max: 2,
            unit: "mins",
          },
        }),
      },
    },
    stealth: {
      name: "Relaxed",
      icon: "fa-user-secret",
      description: "Long human-like delays and imperfect grades",
      settings: {
        autoAnswerFeature: true,
        autoAdvanceFeature: true,
        autoTutorialFeature: true,
        autoDiscussionFeature: false,
        autoSubmitFeature: true,
        preventLogoutFeature: true,
        censorPrivateInfoFeature: false,
        autoAdvanceShowTimer: "true",
        autoAdvanceSkipGraded: false,
        autoAnswerRetryNotMastered: false,
        autoAssessmentMinGradeRange: "80%",
        autoAssessmentMaxGradeRange: "100%",
        "autoAdvanceMinDelay-default": "15",
        "autoAdvanceMaxDelay-default": "30",
        "autoAdvanceMinDelayTime-default": "sec",
        "autoAdvanceMaxDelayTime-default": "sec",
        ...helper228({
          assignment: {
            min: 20,
            max: 40,
            unit: "sec",
          },
          tutorial: {
            min: 10,
            max: 20,
            unit: "sec",
          },
          pretest: {
            min: 8,
            max: 15,
            unit: "mins",
          },
          masterytest: {
            min: 15,
            max: 25,
            unit: "mins",
          },
          posttest: {
            min: 25,
            max: 40,
            unit: "mins",
          },
          eoctest: {
            min: 40,
            max: 55,
            unit: "mins",
          },
          exam: {
            min: 30,
            max: 50,
            unit: "mins",
          },
          discussion: {
            min: 3,
            max: 6,
            unit: "mins",
          },
        }),
      },
    },
    minimal: {
      name: "Essentials",
      icon: "fa-leaf",
      description: "Only Auto Answer; no auto advance or submit",
      settings: {
        autoAnswerFeature: true,
        autoAdvanceFeature: false,
        autoTutorialFeature: false,
        autoDiscussionFeature: false,
        autoSubmitFeature: false,
        preventLogoutFeature: true,
        censorPrivateInfoFeature: false,
        autoAnswerRetryNotMastered: false,
        autoAssessmentMinGradeRange: "80%",
        autoAssessmentMaxGradeRange: "100%",
      },
    },
  },
  platformPresets = {
    edgenuity: edgenuityPresets,
    edmentum: edmentumPresets,
  },
  platformFeatures = {
    edgenuity: [
      "autoAdvanceFeature",
      "autoSubmitFeature",
      "autoAssessmentFeature",
      "autoAssignmentFeature",
      "autoInstructionFeature",
      "autoNotesFeature",
      "autoWriteFeature",
      "autoProjectFeature",
      "skipLanguageFeature",
      "videoControlsFeature",
      "preventLogoutFeature",
      "censorPrivateInfoFeature",
      "autoTutorialFeature",
    ],
    edmentum: [
      "autoAnswerFeature",
      "autoAdvanceFeature",
      "autoTutorialFeature",
      "autoDiscussionFeature",
      "autoSubmitFeature",
      "preventLogoutFeature",
      "censorPrivateInfoFeature",
    ],
  };
/* c4RibZd */
function helper229(arg1, arg2, arg3) {
  const value2 = (platformPresets[arg2] ?? edgenuityPresets)[arg3];
  if (!value2) {
    return false;
  }
  const value3 = platformFeatures[arg2] ?? platformFeatures.edgenuity;
  value3.forEach((item) => {
    return arg1.GM_setValue(item, false);
  });
  Object.entries(value2.settings).forEach(([arg12, arg22]) => {
    return arg1.GM_setValue(arg12, arg22);
  });
  return true;
}
class SavedConfigs {
  constructor(arg1, arg2, arg3 = "edgenuity") {
    this.ctx = arg1;
    this.menu = arg2;
    this.platform = arg3;
    this.configs = [];
    this.self = this;
    this.fileInput = document.getElementById("loadConfigsFile");
    this.configList = document.getElementById("configList");
    this.loadSavedConfigs();
    this.setupListeners();
    this.renderConfigList();
  }
  loadSavedConfigs() {
    const value2 = this.ctx.GM_getValue("savedConfigs", "[]");
    try {
      this.configs = JSON.parse(value2);
    } catch {
      this.configs = [];
    }
  }
  saveSavedConfigs() {
    this.ctx.GM_setValue("savedConfigs", JSON.stringify(this.configs));
  }
  setupListeners() {
    const value2 = this.self,
      importConfigBtnElement = document.getElementById("importConfigBtn");
    importConfigBtnElement?.addEventListener("click", function (...args) {
      var options2 = {
        get udmLpo() {
          return value2;
        },
      };
      return helper130(args, options2);
    });
    this.fileInput?.addEventListener("change", function (...args) {
      var options2 = {
        get IZnET4() {
          return value2;
        },
      };
      return helper129(args, options2);
    });
    const exportConfigBtnElement = document.getElementById("exportConfigBtn");
    exportConfigBtnElement?.addEventListener("click", function (...args) {
      var options2 = {
        get EO594ck() {
          return value2;
        },
      };
      return helper128(args, options2);
    });
    const newConfigBtnElement = document.getElementById("newConfigBtn");
    newConfigBtnElement?.addEventListener("click", function (...args) {
      var options2 = {
        get daGOkg() {
          return value2;
        },
      };
      return helper127(args, options2);
    });
    document.querySelectorAll(".preset-btn").forEach(function (...item) {
      var options2 = {
        get BMdoFNJ() {
          return value2;
        },
        UQhaA1p(...args) {
          return helper188(...args);
        },
        V9vdV1(...args) {
          return helper126(...args);
        },
      };
      return helper125(item, options2);
    });
  }
  generateConfigId(...args) {
    var options2 = {};
    return helper124(args, options2);
  }
  getCurrentConfigData() {
    const value2 = this.ctx;
    return this.ctx.GM_listValues().reduce(function (...args) {
      var options2 = {
        get ZpDGqVI() {
          return value2;
        },
        VUHQBzG(...args2) {
          return helper227(...args2);
        },
      };
      return helper123(args, options2);
    }, {});
  }
  createNewConfig() {
    const value2 = "Config " + (this.configs.length + 1),
      options2 = {
        id: this.generateConfigId(),
        name: value2,
        data: this.getCurrentConfigData(),
        createdAt: Date.now(),
      };
    this.configs.unshift(options2);
    this.saveSavedConfigs();
    this.renderConfigList();
    showToast("\u2705 New config created!", 3000);
  }
  applyConfig(arg1) {
    const value2 = this.self,
      value3 = this.ctx;
    Object.entries(arg1.data).forEach(function (...item) {
      var options2 = {
        get bT1thWX() {
          return value3;
        },
        get G1W2od_() {
          return value2;
        },
        yikVQrL(...args) {
          return helper227(...args);
        },
      };
      return helper122(item, options2);
    });
    value3.GM_setValue("activeConfigId", arg1.id);
    this.renderConfigList();
    showToast('\u2705 Applied "' + arg1.name + '"', 3000);
  }
  renameConfig(arg1, arg2) {
    const value2 = this.configs.find(function (...item) {
      var options2 = {
        get pg376ha() {
          return arg1;
        },
      };
      return helper121(item, options2);
    });
    if (value2) {
      value2.name = arg2;
      this.saveSavedConfigs();
      this.renderConfigList();
    }
  }
  deleteConfig(arg1) {
    this.configs = this.configs.filter(function (...item) {
      var options2 = {
        get M1NK9v() {
          return arg1;
        },
      };
      return helper120(item, options2);
    });
    this.saveSavedConfigs();
    this.renderConfigList();
    showToast("\uD83D\uDDD1\uFE0F Config deleted", 3000);
  }
  updateConfig(arg1) {
    const value2 = this.configs.find(function (...item) {
      var options2 = {
        get HApaff() {
          return arg1;
        },
      };
      return helper119(item, options2);
    });
    if (value2) {
      value2.data = this.getCurrentConfigData();
      this.saveSavedConfigs();
      showToast('\u2705 Updated "' + value2.name + '"', 3000);
    }
  }
  exportConfig(arg1) {
    const value2 = this.self,
      value3 = arg1.data.discordWebhookUrl || "",
      value4 = "" + arg1.name.replace(new RegExp("[^a-z0-9]", "gi"), "-").toLowerCase() + ".json";
    value3
      ? showModal(
          "Export Config",
          "This config contains a Discord Webhook URL. Would you like to include it in the exported file?",
          [
            {
              text: "Remove It",
              color: "secondary",
              onClick: () => {
                document.getElementById("nexusmodal")?.classList.remove("modal--show");
                const options2 = {
                  ...arg1.data,
                  discordWebhookUrl: "",
                };
                value2.downloadFile(JSON.stringify(options2, null, 2), value4, "application/json");
                showToast('\uD83D\uDCE5 Exported "' + arg1.name + '" (webhook removed)', 3000);
              },
            },
            {
              text: "Keep It",
              color: "primary",
              onClick: () => {
                document.getElementById("nexusmodal")?.classList.remove("modal--show");
                value2.downloadFile(JSON.stringify(arg1.data, null, 2), value4, "application/json");
                showToast('\uD83D\uDCE5 Exported "' + arg1.name + '"', 3000);
              },
            },
          ],
        )
      : (this.downloadFile(JSON.stringify(arg1.data, null, 2), value4, "application/json"),
        showToast('\uD83D\uDCE5 Exported "' + arg1.name + '"', 3000));
  }
  exportCurrentConfig() {
    const value2 = this.self,
      value3 = this.getCurrentConfigData(),
      value4 = value3.discordWebhookUrl || "";
    value4
      ? showModal(
          "Export Config",
          "This config contains a Discord Webhook URL. Would you like to include it in the exported file?",
          [
            {
              text: "Remove It",
              color: "secondary",
              onClick: () => {
                document.getElementById("nexusmodal")?.classList.remove("modal--show");
                const options2 = {
                  ...value3,
                  discordWebhookUrl: "",
                };
                value2.downloadFile(
                  JSON.stringify(options2, null, 2),
                  "nexus-config.json",
                  "application/json",
                );
                showToast("\uD83D\uDCE5 Config exported (webhook removed)", 3000);
              },
            },
            {
              text: "Keep It",
              color: "primary",
              onClick: () => {
                document.getElementById("nexusmodal")?.classList.remove("modal--show");
                value2.downloadFile(
                  JSON.stringify(value3, null, 2),
                  "nexus-config.json",
                  "application/json",
                );
                showToast("\uD83D\uDCE5 Config exported!", 3000);
              },
            },
          ],
        )
      : (this.downloadFile(JSON.stringify(value3, null, 2), "nexus-config.json", "application/json"),
        showToast("\uD83D\uDCE5 Config exported!", 3000));
  }
  applyPreset(arg1) {
    const value2 = this.self,
      value3 = (platformPresets[this.platform] ?? edgenuityPresets)[arg1];
    if (!value3) {
      return;
    }
    helper229(this.ctx, this.platform, arg1);
    const value4 = platformFeatures[this.platform] ?? platformFeatures.edgenuity;
    value4.forEach((item) => {
      return value2.applyConfigValue(item, false);
    });
    Object.entries(value3.settings).forEach(([arg12, arg2]) => {
      return value2.applyConfigValue(arg12, arg2);
    });
    showToast('\u26A1 Applied "' + value3.name + '" preset', 3000);
  }
  renderConfigList() {
    const value2 = this.self;
    if (!this.configList) {
      return;
    }
    const value3 = this.ctx.GM_getValue("activeConfigId", "");
    if (this.configs.length === 0) {
      this.configList.innerHTML = `
        <div class="config-empty">
          <i class="fas fa-folder-open"></i>
          <span>Save your setup</span>
          <small>Create a profile or import a file</small>
        </div>
      `;
      return;
    }
    this.configList.innerHTML = this.configs
      .map(function (...item) {
        var options2 = {
          get n3XJDUC() {
            return value3;
          },
          get oETp3d() {
            return value2;
          },
        };
        return helper118(item, options2);
      })
      .join("");
    this.configList.querySelectorAll(".config-item-btn").forEach(function (...item) {
      var options2 = {
        get h2hOJYK() {
          return value2;
        },
        n2lcrl(...args) {
          return helper188(...args);
        },
        O_4Ouc(...args) {
          return helper117(...args);
        },
        PZad40(...args) {
          return helper116(...args);
        },
      };
      return helper115(item, options2);
    });
    this.configList.querySelectorAll(".config-item").forEach(function (...item) {
      var options2 = {
        get CAuJxM7() {
          return value2;
        },
        DJZiiM(...args) {
          return helper188(...args);
        },
        J_DdJv(...args) {
          return helper114(...args);
        },
        DMlxtj(...args) {
          return helper113(...args);
        },
      };
      return helper112(item, options2);
    });
  }
  startRename(arg1) {
    const value2 = this.self,
      value3 = this.configs.find(function (...item) {
        var options2 = {
          get YCxmYwq() {
            return arg1;
          },
        };
        return helper111(item, options2);
      });
    if (!value3) {
      return;
    }
    const element2 = this.configList.querySelector('.config-item-name[data-id="' + arg1 + '"]');
    if (!element2) {
      return;
    }
    const inputElement = document.createElement("input");
    inputElement.type = "text";
    inputElement.className = "config-rename-input";
    inputElement.value = value3.name;
    const handler = function (...args) {
      var options2 = {
        get MMtweH() {
          return inputElement;
        },
        get geHt6g() {
          return value3;
        },
        get ZL_3s0() {
          return value2;
        },
        get QWc_F5() {
          return arg1;
        },
      };
      return helper110(args, options2);
    };
    inputElement.addEventListener("blur", handler);
    inputElement.addEventListener("keydown", function (...event2) {
      var options2 = {
        get hfum_Mt() {
          return value2;
        },
        Qsy65iI(...args) {
          return handler(...args);
        },
      };
      return helper109(event2, options2);
    });
    element2.textContent = "";
    element2.appendChild(inputElement);
    inputElement.focus();
    inputElement.select();
  }
  escapeHtml(...args) {
    var options2 = {};
    return helper108(args, options2);
  }
  formatDate(...args) {
    var options2 = {};
    return helper107(args, options2);
  }
  downloadFile(...args) {
    var options2 = {
      eWsnrZ2(...args2) {
        return helper106(...args2);
      },
    };
    return helper105(args, options2);
  }
  async loadConfig(arg1) {
    const value2 = this.self,
      value3 = arg1.target.files?.[0];
    if (!value3) {
      return;
    }
    if (value3.size > 1048576) {
      showToast("\u274C File is too large. Max size is 1MB.", 5000);
      return;
    }
    if (!value3.name.endsWith(".json")) {
      showToast("\u274C Invalid file type. Please upload a JSON file.", 5000);
      return;
    }
    const value4 = new globalThis.FileReader(),
      value5 = this.ctx;
    value4.onload = async function (...args) {
      var options2 = {
        get xQhUVn() {
          return value3;
        },
        get ZgL3EV8() {
          return value2;
        },
        get s_1PKD() {
          return value5;
        },
        get HaI7vhN() {
          return config;
        },
        C9rJ61_(...args2) {
          return helper188(...args2);
        },
        gy6P9UE(...args2) {
          return helper227(...args2);
        },
        cHHJgEF(...args2) {
          return helper104(...args2);
        },
        K911hV(...args2) {
          return helper103(...args2);
        },
        UF8PuY(...args2) {
          return showToast(...args2);
        },
      };
      return helper102(args, options2);
    };
    value4.readAsText(value3);
    arg1.target.value = "";
  }
  saveConfig() {
    const value2 = this.ctx,
      value3 = this.ctx.GM_listValues().reduce(function (...args) {
        var options2 = {
          get jOX9Ud_() {
            return value2;
          },
          wtSVyM(...args2) {
            return helper227(...args2);
          },
        };
        return helper101(args, options2);
      }, {});
    this.downloadFile(JSON.stringify(value3, null, 2), "nexus-config.json", "application/json");
    showToast("\u2705 Current config downloaded.", 5000);
  }
  applyConfigValue(arg1, arg2) {
    const element2 = document.getElementById(arg1);
    if (element2?.classList.contains("feature")) {
      element2.classList.toggle("on", !!arg2);
    }
    if (element2 instanceof HTMLInputElement || element2 instanceof globalThis.HTMLSelectElement) {
      element2 instanceof HTMLInputElement && (element2.type === "checkbox" || element2.type === "radio")
        ? (element2.checked = !!arg2)
        : (element2.value = arg2);
    }
    switch (arg1) {
      case "selectedTheme":
        ThemeSettings.applyTheme(arg2);
        break;
      case "darkModeEnabled":
        document.body.classList.toggle("dark-mode", !!arg2);
        break;
      case "menuCollapsed":
        this.updateMenuCollapse(arg2);
        break;
      case "menuTab":
        this.activateTab(arg2);
        break;
      case "menuLeft":
        this.menu.style.left = "" + arg2 + "px";
        break;
      case "menuTop":
        this.menu.style.top = "" + arg2 + "px";
        break;
    }
  }
  updateMenuCollapse(arg1) {
    const collapseButtonElement = document.getElementById("collapseButton");
    if (!collapseButtonElement) {
      return;
    }
    this.menu.classList.toggle("collapsed", arg1);
    collapseButtonElement.innerHTML = '<i class="fas fa-chevron-' + (arg1 ? "right" : "left") + '"></i>';
  }
  activateTab(...args) {
    var options2 = {};
    return helper100(args, options2);
  }
}
class MenuTabs {
  constructor(arg1, arg2) {
    this.ctx = arg1;
    this.menu = arg2;
    this.self = this;
    const tabsElement = this.menu.querySelector("#tabs");
    if (!tabsElement) {
      throw new Error('Element with id "tabs" not found in menu.');
    }
    this.tabs = tabsElement;
    this.tabButtons = this.tabs.querySelectorAll(".tab-button");
    this.tabContents = this.menu.querySelectorAll(".tab-content");
    this.initialize();
  }
  initialize() {
    this.setupTabListeners();
    this.loadSavedTab();
    this.setupSyncListener();
  }
  setupTabListeners() {
    const value2 = this.self;
    this.tabButtons.forEach(function (...item) {
      var options2 = {
        get XxkfqI9() {
          return value2;
        },
        fV2r5c(...args) {
          return helper099(...args);
        },
      };
      return helper098(item, options2);
    });
  }
  activateTab(arg1, arg2) {
    this.tabButtons.forEach(function (...item) {
      var options2 = {};
      return helper097(item, options2);
    });
    this.tabContents.forEach(function (...item) {
      var options2 = {};
      return helper096(item, options2);
    });
    arg1.classList.add("active");
    this.menu.querySelector("#" + arg2)?.setAttribute("style", "display: block;");
    this.ctx.GM_setValue("menuTab", arg2);
  }
  loadSavedTab() {
    const value2 = this.ctx.GM_getValue("menuTab", "features"),
      element2 = this.tabs.querySelector('[data-tab="' + value2 + '"]');
    if (element2) {
      element2.click();
    }
  }
  setupSyncListener() {
    const value2 = this.self;
    this.ctx.GM_addValueChangeListener("menuTab", function (...args) {
      var options2 = {
        get fpPVxT_() {
          return value2;
        },
      };
      return helper095(args, options2);
    });
  }
}
class ServiceSettings {
  constructor(arg1, arg2, arg3) {
    this.ctx = arg1;
    this.menu = arg2;
    this.data = arg3;
    this.self = this;
    if (!this.data.isService) {
      return;
    }
    this.removeButton = this.menu.querySelector("#removeServiceKey");
    this.setupListener();
  }
  setupListener() {
    if (!this.removeButton) {
      return;
    }
    const value2 = this.self;
    this.removeButton.addEventListener("click", async function (...event2) {
      var options2 = {
        get vkjKPB() {
          return value2;
        },
      };
      return helper094(event2, options2);
    });
  }
  async removeServiceKey() {
    let value2 = this.self;
    this.removeButton.disabled = true;
    try {
      const value3 = await loadProfile(),
        options2 = {
          userId: value3.id || value3.studentId,
        },
        key2 = await importKey(),
        encrypted = await encryptMessage(options2, key2);
      this.ctx.GM_xmlhttpRequest({
        method: "POST",
        url: "" + this.ctx.baseURL + "/api/auth/remove-service",
        data: encrypted,
        headers: {
          "Content-Type": "text/plain",
        },
        onload: async function (...response) {
          var options3 = {
            get N9bl0a() {
              return key2;
            },
            get q201xN7() {
              return value2;
            },
            set q201xN7(arg1) {
              value2 = arg1;
            },
            EDNLoc(...args) {
              return decryptMessage(...args);
            },
            yt6CZE(...args) {
              return showModal(...args);
            },
          };
          return helper093(response, options3);
        },
      });
    } catch (error2) {
      this.removeButton.disabled = false;
      console.error("" + config.BRAND_NAME + ": Error removing service key:", error2);
      showModal("An error occurred.", "Failed to remove service key. Please try again.");
      throw error2;
    }
  }
}
const focusWarningShownSetting = "focusWarningShown";
class NexusMenu {
  constructor(arg1) {
    this.ctx = arg1;
    this.self = this;
    this.hasShownWarning = this.ctx.GM_getValue(focusWarningShownSetting, false);
    this.initialize();
  }
  initialize() {
    if (this.hasShownWarning) {
      return;
    }
    let value2 = this.self;
    this.onBlur = function TccqBP(...event2) {
      var options2 = {
        get fhYBM2p() {
          return value2;
        },
        set fhYBM2p(arg1) {
          value2 = arg1;
        },
        get Oh_lQY() {
          return focusWarningShownSetting;
        },
        cp7qwn(...args) {
          return showModal(...args);
        },
        QP7aq7p(...args) {
          return helper077(...args);
        },
        Ct53PVm(...args) {
          return helper076(...args);
        },
      };
      return helper075(event2, options2);
    };
    window.addEventListener("blur", this.onBlur);
  }
}
/* rBMiQIE → RKR2GI */
async function mountMenu(arg1, arg2, arg3) {
  const date2 = new Date(arg2.expiresAt),
    value2 = arg2.expiresAt == null ? {mmddyyyy:"Never",hhmmpm:"—"} : helper206(date2),
    value3 = await createOverlay(arg1, arg3, arg2, value2);
  document.body.insertAdjacentHTML("beforeend", value3);
  const value4 = helper208("nexusmenu"),
    value5 = helper208("menuHeader");
  (0, globalThis.requestAnimationFrame)(() => {
    return value4.classList.add("nexus-enter");
  });
  new MenuPosition(arg1, value4, value5);
  new MenuTabs(arg1, value4);
  new FeatureSettings(arg1, value4, arg3);
  new ThemeSettings(arg1, value4);
  new SavedConfigs(arg1, value4, arg3);
  new ServiceSettings(arg1, value4, arg2);

  new NexusMenu(arg1);
  value4.querySelectorAll(".delay-accordion-header").forEach((item) => {
    item.addEventListener("click", () => {
      item.closest(".delay-accordion")?.classList.toggle("open");
    });
  });
}
/* xKti9D */
function helper235(arg1, arg2, arg3) {
  const options2 = {
      type: "keydown",
      propagate: false,
      target: document,
    },
    options3 = {
      ...options2,
      ...arg3,
    },
    value2 =
      typeof options3.target === "string" ? document.getElementById(options3.target) : options3.target,
    parts = arg1.toLowerCase().split("+");
  let value3 = parts.includes("ctrl") || parts.includes("control"),
    value4 = parts.includes("shift"),
    value5 = parts.includes("alt"),
    value6 = parts.includes("meta") || parts.includes("cmd") || parts.includes("command");
  const filtered = parts.filter((item) => {
      return !["ctrl", "control", "shift", "alt", "meta", "cmd", "command"].includes(item);
    }),
    handler = (arg12) => {
      const value7 = new RegExp("Mac|iPod|iPhone|iPad", "").test(navigator.platform),
        value8 = value3
          ? value7
            ? arg12.metaKey || arg12.ctrlKey
            : arg12.ctrlKey
          : !arg12.ctrlKey && !arg12.metaKey,
        value9 = value4 ? arg12.shiftKey : !arg12.shiftKey,
        value10 = value5 ? arg12.altKey : !arg12.altKey,
        value11 = value6 ? arg12.metaKey : true,
        value12 =
          filtered.length === 0 ||
          filtered.some((item) => {
            return arg12.key.toLowerCase() === item;
          });
      if (value8 && value9 && value10 && value11 && value12) {
        arg2(arg12);
        if (!options3.propagate) {
          arg12.stopPropagation();
          arg12.preventDefault();
        }
      }
    };
  value2.addEventListener(options3.type, handler, false);
  return () => {
    value2.removeEventListener(options3.type, handler, false);
  };
}
/* bMXDFH */
function helper236(arg1) {
  const handler = () => {
    arg1.GM_setValue("menuHidden", !arg1.GM_getValue("menuHidden", false));
  };
  helper235("ctrl+alt+d", handler);
  helper235("ctrl+shift+d", handler);
  helper235("ctrl+alt+a", () => {
    arg1.GM_listValues().forEach((item) => {
      arg1.GM_setValue(item, undefined);
    });
    document.getElementById("nexusmenu").style.display = "none";
  });
}
let state237 = false;
/* q9yc4Cs */
function helper238() {
  if (state237) {
    return;
  }
  state237 = true;
  try {
    const value2 = window.AudioContext || window.webkitAudioContext;
    if (value2) {
      const value3 = new value2(),
        value4 = value3.createOscillator(),
        value5 = value3.createGain();
      value5.gain.value = 0.0005;
      value4.frequency.value = 100;
      value4.connect(value5).connect(value3.destination);
      value4.start();
      if (value3.state === "suspended") {
        const items2 = ["pointerdown", "keydown"],
          handler = () => {
            void value3.resume().catch(() => {});
            for (const item of items2) document.removeEventListener(item, handler, true);
          };
        for (const item of items2) document.addEventListener(item, handler, true);
      }
    }
  } catch {}
  try {
    const blob = new Blob(["setInterval(()=>postMessage(0),500)"], {
        type: "application/javascript",
      }),
      worker = new Worker(URL.createObjectURL(blob));
    worker.onmessage = () => {};
  } catch {}
}
/* fehzYfT */
function workerInterval(callback, interval2) {
  const intervalMs = Math.max(1, Math.floor(interval2));
  try {
    const value2 =
        "let t=setInterval(()=>postMessage(0)," +
        intervalMs +
        ");" +
        'onmessage=(e)=>{if(e.data==="stop"){clearInterval(t);close();}}',
      value3 = URL.createObjectURL(
        new Blob([value2], {
          type: "application/javascript",
        }),
      ),
      worker = new Worker(value3);
    worker.onmessage = () => {
      try {
        callback();
      } catch {}
    };
    return () => {
      try {
        worker.postMessage("stop");
        worker.terminate();
        URL.revokeObjectURL(value3);
      } catch {}
    };
  } catch {
    const value2 = setInterval(() => {
      try {
        callback();
      } catch {}
    }, intervalMs);
    return () => {
      return clearInterval(value2);
    };
  }
}
/* DVK3nBl */
function helper239(arg1) {
  return new Promise((resolve2) => {
    const value2 = workerInterval(() => {
      value2();
      resolve2();
    }, arg1);
  });
}
/* hjee1AV */
function helper240(arg1) {
  const value2 = SharedState.getInstance().get("inactivityTimeout");
  if (value2) {
    clearTimeout(value2);
  }
  SharedState.getInstance().set(
    "inactivityTimeout",
    setTimeout(() => {
      if (helper201(arg1, "preventLogoutFeature")) {
        return (window.location.href = window.location.href);
      }
    }, 120000),
  );
}
/* KDo5Ph */
function helper241(arg1) {
  const inActivityMessageElement = document.getElementById("inActivityMessage");
  if (inActivityMessageElement && helper204(inActivityMessageElement)) {
    const timerStayElement2 = inActivityMessageElement.querySelector("#timerStay");
    if (timerStayElement2) {
      timerStayElement2.click();
    }
  }
  const timerStayElement = document.getElementById("timerStay");
  if (timerStayElement && helper204(timerStayElement)) {
    timerStayElement.click();
  }
  const filtered = Array.from(document.querySelectorAll(".MuiDialog-container")).filter((item) => {
      return helper204(item);
    }),
    value2 = filtered.find((item) => {
      const lowercase = (item.innerText || "").toLowerCase();
      return (
        lowercase.includes("still there") ||
        lowercase.includes("still working") ||
        lowercase.includes("inactive") ||
        lowercase.includes("logged out") ||
        lowercase.includes("session") ||
        lowercase.includes("stay signed in") ||
        lowercase.includes("keep me signed in")
      );
    });
  if (value2) {
    const value3 = value2.querySelectorAll("button")[2];
    if (value3) {
      value3.click();
    }
  }
}
/* ic1efV → hX0LDER */
async function waitForElement(selector, timeout2 = 5000, parent = document) {
  const timeoutMs = typeof timeout2 === "number" && timeout2 > 0 ? timeout2 : 5000;
  return new Promise((resolve2, reject) => {
    const element2 = parent.querySelector(selector);
    if (element2) {
      return resolve2(element2);
    }
    const value2 = Date.now() + timeoutMs,
      value3 = workerInterval(() => {
        const element3 = parent.querySelector(selector);
        if (element3) {
          value3();
          resolve2(element3);
        } else {
          if (Date.now() >= value2) {
            value3();
            reject(
              new Error('Element with selector "' + selector + '" not found within ' + timeoutMs + "ms"),
            );
          }
        }
      }, 100);
  });
}
/* FuAXvk → oRyy5b */
async function helper242(arg1, arg2 = 8000, arg3 = document) {
  const items2 = Array.from(arg3.querySelectorAll(arg1));
  if (items2.length) {
    return items2;
  }
  const value2 = typeof arg2 === "number" && arg2 > 0 ? arg2 : 8000;
  return new Promise((resolve2) => {
    const observer = new MutationObserver(() => {
        const items3 = Array.from(arg3.querySelectorAll(arg1));
        if (items3.length) {
          observer.disconnect();
          resolve2(items3);
        }
      }),
      value3 = arg3 instanceof globalThis.Document ? arg3.body : arg3;
    observer.observe(value3, {
      childList: true,
      subtree: true,
    });
    setTimeout(() => {
      observer.disconnect();
      resolve2(null);
    }, value2);
  });
}
/* y5F4Am → JDEJY0 */
async function clickWithRetry(element2, maxAttempts = 3) {
  return new Promise((resolve2, reject) => {
    const handler = (arg1) => {
      if (arg1 > maxAttempts) {
        return reject(new Error("Failed to click element after multiple attempts"));
      }
      element2.click();
      const value2 = new Event("change", {
        bubbles: true,
        cancelable: true,
      });
      element2.dispatchEvent(value2);
      element2.checked || element2.value
        ? resolve2()
        : setTimeout(() => {
            return handler(arg1 + 1);
          }, 100);
    };
    handler(1);
  });
}
/* jMa1DoM → HREfP1a */
async function helper243(arg1) {
  return new Promise((resolve2) => {
    return setTimeout(resolve2, arg1);
  });
}
/* rJvzSzJ → LEUfKg */
async function helper244(arg1, arg2) {
  const value2 = Object.getOwnPropertyDescriptor(arg1, "value"),
    value3 = value2 && value2.set,
    value4 = Object.getPrototypeOf(arg1),
    value5 = Object.getOwnPropertyDescriptor(value4, "value"),
    value6 = value5 && value5.set;
  if (value6 && value3 !== value6) {
    value6.call(arg1, arg2);
  } else {
    if (value3) {
      value3.call(arg1, arg2);
    }
  }
  arg1.dispatchEvent(
    new Event("input", {
      bubbles: true,
    }),
  );
}
/* s8_jIX → lKO8CA4 */
function helper245(arg1, arg2, arg3 = 5000) {
  return new Promise((resolve2) => {
    const value2 = Date.now() + arg3,
      value3 = workerInterval(() => {
        const items2 = Array.from(document.querySelectorAll(arg1)),
          value4 = items2.find((item) => {
            return item.innerText.trim() === arg2;
          });
        if (value4 && !value4.disabled) {
          value3();
          resolve2(value4);
        } else {
          if (Date.now() >= value2) {
            value3();
            resolve2(null);
          }
        }
      }, 100);
  });
}
/* D4_5Bvp → cM5nG8i */
function helper246(arg1, arg2, arg3 = 5000) {
  return new Promise((resolve2) => {
    const value2 = Date.now() + arg3,
      value3 = workerInterval(() => {
        const items2 = Array.from(document.querySelectorAll(arg1)),
          filtered = items2.filter((item) => {
            return item.innerText.trim() === arg2 && !item.disabled;
          });
        if (items2.length > 0 && filtered.length === items2.length) {
          value3();
          resolve2(filtered);
        } else {
          if (Date.now() >= value2) {
            value3();
            resolve2(null);
          }
        }
      }, 100);
  });
}
/* X5cz6F → dueKEod */
async function waitForPlayer(arg1, arg2 = 10000) {
  return new Promise((...resolve2) => {
    resolve2.length = 2;
    const value2 = Date.now();
    resolve2.a = false;
    resolve2[-80] = null;
    resolve2.c = false;
    const count2 = 500,
      handler = () => {
        const playerLoadingSpinnerElement = document.getElementById("player-loading-spinner");
        if (!playerLoadingSpinnerElement) {
          return false;
        }
        return (
          playerLoadingSpinnerElement.getAttribute("aria-hidden") === "false" ||
          playerLoadingSpinnerElement.style.visibility !== "hidden"
        );
      },
      handler2 = () => {
        if (Date.now() - value2 > arg2) {
          observer.disconnect();
          resolve2[1](new Error("Timeout waiting for next question part"));
          return;
        }
        const value6 = handler();
        if (value6) {
          resolve2.c = true;
          return;
        }
        if (!resolve2.a) {
          const wnrCcquestionQuestionCompletedElement = arg1.querySelector(
            ".wnr-ccquestion-question-completed",
          );
          if (wnrCcquestionQuestionCompletedElement) {
            resolve2.a = true;
            resolve2[-80] = Date.now();
          } else {
            return;
          }
        }
        if (!resolve2.c && resolve2[-80]) {
          if (Date.now() - resolve2[-80] < count2) {
            return;
          }
        }
        const element2 = document.querySelector(
          ".wnr-ccquestion-question-item-container:not(.wnr-ccquestion-question-completed)",
        );
        if (!element2) {
          observer.disconnect();
          resolve2[0](null);
          return;
        }
        const container = element2.closest(".wnr-ccquestion-question-container");
        if (container && container !== arg1) {
          observer.disconnect();
          resolve2[0](container);
          return;
        }
      },
      observer = new MutationObserver(() => {
        handler2();
      });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "style", "aria-hidden"],
    });
    handler2();
    const value3 = setInterval(() => {
        handler2();
      }, 100),
      value4 = resolve2[0],
      value5 = resolve2[1];
    resolve2[0] = (arg12) => {
      clearInterval(value3);
      value4(arg12);
    };
    resolve2[1] = (arg12) => {
      clearInterval(value3);
      value5(arg12);
    };
  });
}
/* qXhRkUF → h2O0ut */
function helper247(arg1, arg2, arg3 = 1000) {
  return new Promise((resolve2) => {
    const value2 = Date.now() + arg3,
      value3 = workerInterval(() => {
        const element2 = arg1.document.querySelector(arg2);
        if (element2 && !element2.disabled) {
          value3();
          resolve2(element2);
        } else {
          if (Date.now() >= value2) {
            value3();
            resolve2(null);
          }
        }
      }, 100);
  });
}
/* IUXI0X */
function helper248(arg1) {
  if (!arg1) {
    return;
  }
  arg1.focus();
  const keyEvent = new KeyboardEvent("keydown", {
    key: " ",
    code: "Space",
    keyCode: 32,
    which: 32,
    bubbles: true,
  });
  arg1.dispatchEvent(keyEvent);
  document.execCommand("insertText", false, " ");
  arg1.dispatchEvent(
    new Event("input", {
      bubbles: true,
    }),
  );
}
/* tccjnjb */
function helper249(arg1) {
  if (!arg1) {
    return;
  }
  arg1.focus();
  arg1.click();
}
/* TGM_Vso → Q7dTg0g */
async function helper250(arg1, arg2) {
  var value2, value3;
  const options2 = {
    mZoJXO2(...args) {
      return helper188(...args);
    },
    LzS7gd(...args) {
      return (function (callFrame) {
        var [[], IZbVtKR] = callFrame;
        return Array.from(IZbVtKR.QQPKtz8.querySelectorAll(".lrn_sortable"));
      })([...args]);
    },
    SP87ZXd(...args) {
      return helper243(...args);
    },
    ei8vq5(...args) {
      return qySLKf(...args);
    },
  };
  if (!value3) {
    value3 = async function (...args) {
      var options3 = {
        oJsdiD(...args2) {
          return value2(...args2);
        },
        m6M1SP(...args2) {
          return helper243(...args2);
        },
      };
      return qySLKf(args, options3);
    };
  }
  if (!value2) {
    value2 = function (...args) {
      var options3 = {
        get QQPKtz8() {
          return arg1;
        },
      };
      return options2.LzS7gd(args, options3);
    };
  }
  helper188(value3, 2);
  for (let index2 = 0; index2 < arg2.length; index2++) {
    const value4 = arg2[index2],
      value5 = value2(),
      value6 = value5[index2],
      value7 = parseInt(value6.getAttribute("data-response-index"));
    if (value7 === value4) {
      continue;
    }
    const value8 = value5.find((item) => {
      return parseInt(item.getAttribute("data-response-index")) === value4;
    });
    if (!value8) {
      continue;
    }
    await value3(value8, index2);
  }
}
/* iJk8nt */
function helper251(arg1) {
  const value2 = Object.keys(arg1).find((item) => {
    return item.startsWith("__reactFiber$");
  });
  return arg1[value2];
}
/* xraU4P → YaqR2E */
async function requestJson(context2, path, payload) {
  if (context2.customBackend) return context2.customBackend.request(path, payload);
  const key = await importKey(),
    encrypted = await encryptMessage(payload, key),
    profile = await loadProfile();
  return new Promise((resolve, reject) => {
    context2.GM_xmlhttpRequest({
      method: "POST", url: context2.baseURL + path,
      headers: { Authorization: "Bearer " + (profile.id || profile.studentId || profile.userId), "Content-Type": "text/plain" },
      data: encrypted,
      onload: async response => {
        try {
          const result = await decryptMessage(response.responseText, key);
          if (response.status < 200 || response.status >= 300 || result?.error) reject(createRequestError(path, response, result));
          else resolve(result);
        } catch { reject(createRequestError(path, response)); }
      },
      onerror: response => reject(createRequestError(path, response)),
    });
  });
}
/* yc9rkd */
function helper252(arg1) {
  const value2 = SharedState.getInstance().get("inactivityTimeout");
  if (value2) {
    clearTimeout(value2);
  }
  SharedState.getInstance().set(
    "inactivityTimeout",
    setTimeout(() => {
      if (helper201(arg1, "preventLogoutFeature")) {
        return window.location.reload();
      }
    }, 120000),
  );
}
/* qMZCvP → l0sWVm */
function scheduleSubmit(arg1, arg2, arg3, arg4, arg5 = false, arg6, arg7 = false) {
  const value2 = SharedState.getInstance().get("isSubmitIntervalRunning");
  if (value2) {
    return;
  }
  const value3 = arg1.GM_getValue("autoSubmitMinDelayTime-" + arg2, "sec"),
    value4 = arg1.GM_getValue("autoSubmitMaxDelayTime-" + arg2, "sec");
  SharedState.getInstance().set("isSubmitIntervalRunning", true);
  const href2 = window.location.href;
  SharedState.getInstance().set("lastAutoSubmitUrl", href2);
  const handler = () => {
    Promise.resolve()
      .then(() => {
        return arg3();
      })
      .finally(() => {
        SharedState.getInstance().set("isSubmitIntervalRunning", false);
      });
  };
  let value5 = arg1.GM_getValue("autoSubmitMinDelay-" + arg2, 0) * 1000,
    value6 = arg1.GM_getValue("autoSubmitMaxDelay-" + arg2, 0) * 1000;
  if (value3 === "mins") {
    value5 *= 60;
  } else {
    if (value3 === "hrs") {
      value5 *= helper073("e91yGyJ", 60, 24);
    }
  }
  if (value4 === "mins") {
    value6 *= 60;
  } else {
    if (value4 === "hrs") {
      value6 *= helper073("e91yGyJ", 60, 24);
    }
  }
  let value7 = Math.floor(Math.random() * (value6 - value5 + 1)) + value5;
  if (value7 === 0) {
    handler();
    return;
  }
  if (arg5) {
    showToast("Submitting in (" + Math.ceil(value7 / 1000) + "s)", -1);
  }
  if (arg6) {
    arg6("Submitting in (" + Math.ceil(value7 / 1000) + "s)");
  }
  const value8 = Date.now() + value7,
    value9 = workerInterval(() => {
      helper252(arg1);
      if (!helper201(arg1, "autoSubmitFeature")) {
        if (arg5) {
          helper223();
        }
        value9();
        SharedState.getInstance().set("isSubmitIntervalRunning", false);
        if (arg4) {
          arg4.textContent = "Submit";
          if (arg7) {
            arg4.value = "Submit";
          }
        }
        return;
      }
      const value10 = SharedState.getInstance().get("lastAutoSubmitUrl");
      if (href2 !== value10) {
        if (arg5) {
          helper223();
        }
        value9();
        SharedState.getInstance().set("isSubmitIntervalRunning", false);
        if (arg4) {
          arg4.textContent = "Submit";
          if (arg7) {
            arg4.value = "Submit";
          }
        }
        return;
      }
      value7 = Math.max(0, value8 - Date.now());
      if (arg4) {
        arg4.textContent = "Submitting in (" + Math.ceil(value7 / 1000) + "s)";
        if (arg7) {
          arg4.value = "Submitting in (" + Math.ceil(value7 / 1000) + "s)";
        }
      }
      if (arg5) {
        helper222("Submitting in (" + Math.ceil(value7 / 1000) + "s)");
      }
      if (arg6) {
        arg6("Submitting in (" + Math.ceil(value7 / 1000) + "s)");
      }
      if (value7 <= 0) {
        if (arg5) {
          helper223();
        }
        value9();
        handler();
        return;
      }
    }, 100);
}
/* UZGfmJ8 */
function helper253(arg1) {
  return arg1 <= 10 ? "quiz" : arg1 <= 25 ? "test" : "exam";
}
const autoAssessmentMinGradeRangeSetting = "autoAssessmentMinGradeRange",
  autoAssessmentMaxGradeRangeSetting = "autoAssessmentMaxGradeRange",
  autoAssessmentGuessUnknownSetting = "autoAssessmentGuessUnknown",
  state254 = "100%",
  autoAssignmentGuessUnknownSetting = "autoAssignmentGuessUnknown",
  autoWriteAiMethodSetting = "autoWriteAiMethod",
  autoAdvanceSkipLockedSetting = "autoAdvanceSkipLocked",
  autoAdvanceAssessmentsOnlySetting = "autoAdvanceAssessmentsOnly",
  autoAdvanceMuteVideosSetting = "autoAdvanceMuteVideos",
  state255 = 100,
  discordWebhookUrlSetting = "discordWebhookUrl",
  discordWebhookUsernameSetting = "discordWebhookUsername",
  discordPingUserIdSetting = "discordPingUserId",
  discordLoggingFeatureSetting = "discordLoggingFeature",
  discordWebhookErrorShownSetting = "discordWebhookErrorShown",
  discordErrorDedupSetting = "discordErrorDedup",
  state256 = 1500,
  state257 = "http://127.0.0.1:4181/static/logo.png",
  state258 = ".css-1gp3j9v";
/* q3WDDRp */
function helper259(arg1) {
  return state190.some((item) => {
    return arg1.includes(item);
  });
}
/* liN4yS */
function helper260(arg1) {
  const trimmed = arg1.innerText.trim(),
    value2 = Array.from(arg1.querySelectorAll("img")).map((item) => {
      return item.src;
    });
  return {
    text: trimmed,
    imageLinks: value2,
  };
}
/* WWxG_7 */
function helper261() {
  try {
    const value2 = window.frames[0];
    if (value2?.API) {
      return value2.API;
    }
  } catch {}
  return null;
}
/* yyR9di */
function helper262() {
  const studentPlayerElement = document.getElementById("student-player");
  if (!studentPlayerElement) {
    return null;
  }
  const value2 = helper251(studentPlayerElement);
  if (!value2) {
    return null;
  }
  let value3 = value2;
  for (let index2 = 0; index2 < 15; index2++) {
    if (!value3.return) {
      return null;
    }
    value3 = value3.return;
  }
  return value3.memoizedProps;
}
const eventTitles = {
    activity_started: "Activity Started",
    activity_completed: "Activity Completed",
    assessment_completed: "Assessment Completed",
    error_occurred: "Error Occurred",
    class_completed: "Class Completed",
  },
  eventIcons = {
    activity_started: "\u25B6\uFE0F",
    activity_completed: "\u2705",
    assessment_completed: "\uD83D\uDCDD",
    error_occurred: "\u274C",
    class_completed: "\uD83C\uDF93",
  },
  eventColors = {
    activity_started: 5793266,
    activity_completed: 5763719,
    assessment_completed: 16098851,
    error_occurred: 15548997,
    class_completed: 16705372,
  },
  state263 = new Set(["error_occurred", "class_completed"]);
/* s023EP9 */

/* C5S0ej */
function decodeStudentToken(token) {
  try {
    const part = token.split(".")[1];
    if (!part) return null;
    const base64 = part.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(base64 + "=".repeat((4 - base64.length % 4) % 4)));
  } catch { return null; }
}
function helper265() {
      try {
        const launchData = window.initialization?.InitialLaunchData;
        if (launchData?.StudentName) {
          return String(launchData.StudentName).trim();
        }
      } catch {}
      try {
        for (let index = 0; index < localStorage.length; index++) {
          const storageKey = localStorage.key(index);
          if (!storageKey?.startsWith("oidc.user:")) {
            continue;
          }
          const storedValue = localStorage.getItem(storageKey);
          if (!storedValue) {
            continue;
          }
          const storedUser = JSON.parse(storedValue),
            profile = storedUser?.profile ?? storedUser,
            name = profile?.name || profile?.fullName || profile?.displayName;
          if (name && !name.includes("@") && !name.includes("\\")) {
            return name.trim();
          }
          const givenName = profile?.given_name,
            familyName = profile?.family_name;
          if (givenName && familyName) {
            return "" + givenName.trim() + " " + familyName.trim();
          }
          if (givenName) {
            return givenName.trim();
          }
        }
      } catch {}
      try {
        const cookie = document.cookie.split("; ").find(value => {
          return value.startsWith("access_token=") || value.startsWith("EdgeToken=");
        });
        if (cookie) {
          const accessToken = cookie.slice(cookie.indexOf("=") + 1),
            payload = decodeStudentToken(accessToken),
            name = payload?.name || payload?.fullName || payload?.displayName || payload?.unique_name || payload?.preferred_username;
          if (name && !name.includes("@") && !name.includes("\\")) {
            return name.trim();
          }
          const givenName = payload?.given_name,
            familyName = payload?.family_name;
          if (givenName && familyName) {
            return "" + givenName.trim() + " " + familyName.trim();
          }
          if (givenName) {
            return givenName.trim();
          }
          const username = payload?.username;
          if (username) {
            return username.includes("@") ? username.split("@")[0] : username;
          }
        }
      } catch {}
      try {
        const navbarTitle = document.querySelector(".navbar-title");
        if (navbarTitle?.innerText?.trim()) {
          return navbarTitle.innerText.trim();
        }
        const userTitle = document.querySelector(".user-title");
        if (userTitle?.innerText?.trim()) {
          return userTitle.innerText.trim();
        }
      } catch {}
      return null;
}
/* u1E1GK */
function helper266() {
  try {
    const value2 = SharedState.getInstance().get("dashboardGetClassName"),
      value3 = value2?.();
    if (value3) {
      return value3;
    }
    const href2 = window.location.href;
    if (href2.includes("core.learn")) {
      const value4 = window.initialization?.InitialLaunchData?.CourseName;
      if (value4) {
        return String(value4).trim();
      }
    }
    const courseTitleElement = document.getElementById("course-title");
    if (courseTitleElement?.innerText?.trim()) {
      return courseTitleElement.innerText.trim();
    }
  } catch {}
  return null;
}
let state267 = null,
  state268 = undefined,
  state269 = undefined,
  state270 = "";
/* Dq7YVU8 */
function helper271() {
  try {
    const href2 = window.location.href;
    if (href2.includes("student.ex.edgenuity.com")) {
      const value2 = helper262(),
        value3 = value2?.unitTitle || value2?.lessonTitle;
      if (value3) {
        state267 = String(value3).trim();
      } else {
        const value4 = document.getElementById("lesson-title")?.textContent?.trim(),
          value5 = document.querySelector(".css-s5c528")?.innerText?.trim(),
          value6 = value4 || value5;
        if (value6) {
          state267 = value6;
        }
      }
    } else {
      if (href2.includes("core.learn")) {
        const value2 = window.initialization?.InitialActivityData?.LessonName;
        if (value2) {
          state267 = String(value2).trim();
        }
      }
    }
  } catch {}
  return state267;
}
const state272 = new Set(["activity_completed", "assessment_completed"]);
let state273 = 0,
  state274 = 0;
const state275 = [];
let state276 = false;
/* XFXNqI4 */
function helper277(arg1) {
  const value2 = SharedState.getInstance().get("nexusCtx");
  if (!value2) {
    return;
  }
  if (value2.GM_getValue(discordWebhookErrorShownSetting, false)) {
    return;
  }
  value2.GM_setValue(discordWebhookErrorShownSetting, true);
  showModal(
    "Discord Webhook Error",
    "Failed to send a Discord log (" +
      arg1 +
      `).

Your webhook URL may be invalid or deleted. Update it in the Discord Logging settings.

This notice won't appear again until you save a new webhook URL.`,
  );
}
/* r7lbyy */
function helper278() {
  if (state276 || state275.length === 0) {
    return;
  }
  const value2 = SharedState.getInstance().get("nexusCtx");
  if (!value2) {
    return;
  }
  state276 = true;
  const value3 = state275.shift(),
    value4 = Math.max(0, state256 - (Date.now() - state274)),
    serialized = JSON.stringify(value3.payload),
    handler = () => {
      state274 = Date.now();
      value2.GM_xmlhttpRequest({
        method: "POST",
        url: value3.webhookUrl,
        headers: {
          "Content-Type": "application/json",
        },
        data: serialized,
        onload: (response) => {
          state276 = false;
          if (response.status !== 204 && response.status !== 200) {
            helper277("HTTP " + response.status);
          }
          helper278();
        },
        onerror: () => {
          state276 = false;
          helper277("network error");
          helper278();
        },
      });
    };
  value4 > 0 ? setTimeout(handler, value4) : handler();
}
/* N33z2mZ */
function helper279() {
  try {
    const value2 = SharedState.getInstance().get("dashboardGetEnrollment"),
      value3 = value2?.();
    if (value3?.progress) {
      return {
        percent: value3.progress.percentComplete ?? null,
        grade: value3.progress.overallGrade ?? null,
      };
    }
  } catch {}
  return {
    percent: null,
    grade: null,
  };
}
/* fE7iRAi */
function helper280(arg1, arg2, arg3) {
  const value2 = arg1.GM_getValue(discordWebhookUsernameSetting, "Nexus"),
    value3 = arg1.GM_getValue(discordPingUserIdSetting, "");
  if (state268 === undefined) {
    state268 = helper265();
  }
  const value4 = state268,
    href2 = window.location.href;
  if (state269 === undefined || state270 !== href2) {
    state269 = helper266();
    state270 = href2;
  }
  const value5 = state269,
    { percent: OpJYiKw, grade: bLj9bN } = helper279(),
    value6 = SharedState.getInstance().get("dashboardGetActivityName"),
    value7 = arg3.activity_name || value6?.() || undefined,
    value8 = arg3.section || helper271() || undefined,
    items2 = [];
  if (value7) {
    items2.push({
      name: "Activity",
      value: value7,
      inline: true,
    });
  }
  if (value8) {
    items2.push({
      name: "Section",
      value: value8,
      inline: true,
    });
  }
  const value9 =
    arg3.score && new RegExp("\\d", "").test(arg3.score)
      ? "" + arg3.score.replace("%", "").trim() + "%"
      : undefined;
  if (value9) {
    items2.push({
      name: "Score",
      value: value9,
      inline: true,
    });
  }
  if (value5) {
    items2.push({
      name: "Class",
      value: value5,
      inline: true,
    });
  }
  if (value4) {
    items2.push({
      name: "Student",
      value: value4,
      inline: true,
    });
  }
  if (OpJYiKw != null) {
    items2.push({
      name: "Progress",
      value: "" + Math.round(OpJYiKw) + "% Complete",
      inline: true,
    });
  }
  if (bLj9bN != null) {
    items2.push({
      name: "Class Grade",
      value: "" + Math.round(bLj9bN) + "% Overall",
      inline: true,
    });
  }
  if (arg3.detail) {
    items2.push({
      name: "Detail",
      value: arg3.detail,
      inline: false,
    });
  }
  const options2 = {
    author: {name: "Edgyx activity", icon_url: "https://edgyx.net/logo.png"},
    title: "" + eventIcons[arg2] + " " + eventTitles[arg2],
    color: eventColors[arg2],
    timestamp: new Date().toISOString(),
    footer: {
      text: "Edgyx • Activity log • Made by Skyme",
      icon_url: "https://edgyx.net/logo.png",
    },
  };
  if (items2.length > 0) {
    options2.fields = items2;
  }
  const items3 = [
      {
        type: 1,
        components: [
          {
            type: 2,
            style: 5,
            label: "Open Edgyx",
            url: "https://edgyx.net",
            emoji: {
              name: "\uD83D\uDCCA",
            },
          },
        ],
      },
    ],
    options3 = {
      username: "Edgyx",
      avatar_url: "https://edgyx.net/logo.png",
      embeds: [options2],
      components: items3,
    };
  if (value3 && state263.has(arg2)) {
    options3.content = "<@" + value3 + ">";
  }
  return options3;
}
/* rOG2Ep → lnCDWu */
function discordEvent(arg1, arg2 = {}) {
  const value2 = SharedState.getInstance().get("nexusCtx");
  if (!value2) {
    return;
  }
  const value3 = SharedState.getInstance().get("onDiscordEvent");
  value3?.(arg1, arg2);
  const value4 = value2.GM_getValue(discordWebhookUrlSetting, "");
  if (!value4) {
    return;
  }
  if (!value2.GM_getValue(discordLoggingFeatureSetting, false)) {
    return;
  }
  if (arg1 === "error_occurred") {
    const value5 = arg2.detail ?? "",
      value6 = value2.GM_getValue(discordErrorDedupSetting, "");
    if (value6 === value5) {
      return;
    }
    value2.GM_setValue(discordErrorDedupSetting, value5);
  } else {
    value2.GM_setValue(discordErrorDedupSetting, "");
  }
  if (state272.has(arg1)) {
    const value5 = Date.now();
    if (value5 - state273 > 2000) {
      state273 = value5;
      const value6 = SharedState.getInstance().get("onActivityCompleted");
      value6?.();
    }
  }
  state275.push({
    webhookUrl: value4,
    payload: helper280(value2, arg1, arg2),
  });
  helper278();
}
/* _kclca */
function helper281(arg1) {
  SharedState.getInstance().set("nexusCtx", arg1);
  setInterval(helper271, 2000);
}
const state282 = `We're sorry - An unexpected error has occurred

You can also check our status page to see the latest status of our systems and subscribe for updates: Edgenuity Status   ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎     ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎       ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎    ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎ ‎`;
/* lAAQQ9 → AauWnC */
async function handleWriting(arg1) {
  const value2 = document.getElementById("activity-title")?.textContent;
  if (!value2) {
    return;
  }
  const value3 = SharedState.getInstance().get("isAutoWriting");
  if (value3) {
    if (
      helper201(arg1, "autoSubmitFeature") &&
      !SharedState.getInstance().get("isSubmitIntervalRunning")
    ) {
      const stageFrameElement = document.getElementById("stageFrame"),
        value4 = globalThis.frames[0],
        value5 = Array.from(document.querySelectorAll("#nav-footer-bar button"))?.find((arg12) => {
          return arg12.innerText.toLowerCase().includes("submit");
        });
      if (stageFrameElement && stageFrameElement.contentDocument) {
        const SubmitQuestionsButtonElement =
          stageFrameElement.contentDocument.getElementById("SubmitQuestionsButton");
        if (SubmitQuestionsButtonElement && !SubmitQuestionsButtonElement.disabled) {
          scheduleSubmit(
            arg1,
            "writing",
            () => {
              return SubmitQuestionsButtonElement.click();
            },
            SubmitQuestionsButtonElement,
            false,
            undefined,
            true,
          );
        }
      } else {
        if (value4 && value4?.document) {
          const value6 = value4?.document?.getElementById("SubmitButton");
          if (value6 && !value6.disabled) {
            scheduleSubmit(
              arg1,
              "writing",
              () => {
                return value6.click();
              },
              value6,
              false,
              undefined,
              true,
            );
          }
        } else {
          if (value5 && !value5.disabled) {
            scheduleSubmit(
              arg1,
              "writing",
              () => {
                return value5.click();
              },
              null,
              true,
            );
          }
        }
      }
    }
    return;
  }
  if (document.location.href.includes("core.learn")) {
    const value4 = globalThis.frames[0];
    if (!value4) {
      return;
    }
    let value5;
    try {
      value5 = value4.location.href;
    } catch {
      return;
    }
    SharedState.getInstance().set("isAutoWriting", true);
    if (value5.includes("OnlineContent") || value2.includes("Online Content")) {
      const iframeCkeWysiwygFrameElement2 = value4.document.querySelector("iframe.cke_wysiwyg_frame");
      if (!iframeCkeWysiwygFrameElement2 || !iframeCkeWysiwygFrameElement2.contentWindow) {
        SharedState.getInstance().set("isAutoWriting", false);
        if (helper201(arg1, "autoSubmitFeature")) {
          const SubmitQuestionsButtonElement = value4.document.getElementById("SubmitQuestionsButton");
          if (SubmitQuestionsButtonElement) {
            await helper247(value4, "#SubmitQuestionsButton").then((arg12) => {
              return scheduleSubmit(
                arg1,
                "writing",
                () => {
                  if (arg12) {
                    arg12.click();
                  }
                },
                arg12,
                false,
                undefined,
                true,
              );
            });
          }
        }
        return;
      }
      let value6 = null;
      try {
        value6 = iframeCkeWysiwygFrameElement2.contentWindow.document.querySelector("body.cke_editable");
      } catch {
        SharedState.getInstance().set("isAutoWriting", false);
        return;
      }
      if (!value6) {
        SharedState.getInstance().set("isAutoWriting", false);
        if (helper201(arg1, "autoSubmitFeature")) {
          const SubmitQuestionsButtonElement = value4.document.getElementById("SubmitQuestionsButton");
          if (SubmitQuestionsButtonElement) {
            await helper247(value4, "#SubmitQuestionsButton").then((arg12) => {
              scheduleSubmit(
                arg1,
                "writing",
                () => {
                  if (arg12) {
                    arg12.click();
                  }
                },
                arg12,
                false,
                undefined,
                true,
              );
            });
          }
        }
        return;
      }
      let items2 = [];
      const items3 = Array.from(value4.document.querySelector("ul#OnlineContent-Links").children);
      items3.forEach((item) => {
        const items4 = Array.from(item.querySelectorAll("a"));
        items4.forEach((item2) => {
          items2.push(item2.href);
        });
      });
      if (items2.length > 0) {
        showToast("\u2B50 Generating text for you...", -1);
      }
      Promise.all(
        items2.map(async (item) => {
          return await requestJson(arg1, "/api/fetch", {
            url: item,
          })
            .then((arg12) => {
              return arg12.body;
            })
            .catch((arg12) => {
              const value7 = arg12?.responseHeaders?.["X-Error-ID"];
              discordEvent("error_occurred", {
                detail: "Error fetching online content. ID: " + value7,
              });
              showModal(
                "Error fetching online content",
                "An error has occurred while fetching the online content articles. Error ID: " + value7,
              );
            });
        }),
      ).then(async (arg12) => {
        if (!value4.CKEDITOR) {
          throw new Error("CKEditor not found in iframe.");
        }
        const value7 = arg12.join("\n\n"),
          value8 = value4.CKEDITOR.instances,
          items4 = [];
        Object.keys(value8).forEach((item) => {
          const value10 = value4.CKEDITOR.instances[item].element.$.parentElement,
            innerText2 = value10.innerText;
          items4.push([item, innerText2]);
        });
        const value9 = arg1.GM_getValue("autoWriteOnlineContentMethod", "keywords");
        if (value9 === "keywords") {
          items4.forEach((item) => {
            const [B1rCHkx, pmc1q5] = item;
            value4.CKEDITOR.instances[B1rCHkx].setData(value7);
          });
          helper223();
          if (helper201(arg1, "autoSubmitFeature")) {
            const SubmitQuestionsButtonElement = value4.document.getElementById("SubmitQuestionsButton");
            if (SubmitQuestionsButtonElement) {
              const element2 = await waitForElement(
                ".cke_editable",
                3000,
                value4.document.querySelector("iframe").contentDocument,
              );
              if (element2) {
                helper248(element2);
              }
              await helper247(value4, "#SubmitQuestionsButton").then((arg13) => {
                scheduleSubmit(
                  arg1,
                  "writing",
                  () => {
                    arg13.click();
                  },
                  arg13,
                  false,
                  undefined,
                  true,
                );
              });
            }
          }
          return;
        } else {
          if (arg1.GM_getValue("autoWriteOnlineContentMethod", "ai") === "ai") {
            const value10 = arg1.GM_getValue("autoWriteAiMethod", "aionly");
            if (value10 === "fakeerror") {
              items4.forEach(([arg13]) => {
                value4.CKEDITOR.instances[arg13].setData(state282);
              });
              helper223();
            } else {
              let flag = false;
              await Promise.all(
                items4.map(async (item) => {
                  const [B1rCHkx, pmc1q5] = item,
                    value11 = await requestJson(arg1, "/api/write", {
                      context: value7,
                      question: pmc1q5,
                      method: value10,
                    });
                  if (value11.error) {
                    return (flag = value11.message);
                  }
                  value4.CKEDITOR.instances[B1rCHkx].setData(editorHtmlFromText(value11.text));
                }),
              );
              helper223();
              if (flag) {
                return showModal("Internal Server Error", flag);
              }
            }
            if (helper201(arg1, "autoSubmitFeature")) {
              const SubmitQuestionsButtonElement =
                value4.document.getElementById("SubmitQuestionsButton");
              if (SubmitQuestionsButtonElement) {
                const element2 = await waitForElement(
                  ".cke_editable",
                  3000,
                  value4.document.querySelector("iframe").contentDocument,
                );
                if (element2) {
                  helper248(element2);
                }
                await helper247(value4, "#SubmitQuestionsButton").then((arg13) => {
                  scheduleSubmit(
                    arg1,
                    "writing",
                    () => {
                      arg13.click();
                    },
                    arg13,
                    false,
                    undefined,
                    true,
                  );
                });
              }
            }
          }
        }
      });
      return;
    } else {
      if (value2.includes("Practice")) {
        const iframeCkeWysiwygFrameElement2 = value4.document.querySelector("iframe.cke_wysiwyg_frame");
        if (!iframeCkeWysiwygFrameElement2) {
          SharedState.getInstance().set("isAutoWriting", false);
          if (helper201(arg1, "autoSubmitFeature")) {
            const SubmitQuestionsButtonElement = value4.document.getElementById("SubmitQuestionsButton");
            if (SubmitQuestionsButtonElement) {
              await helper247(value4, "#SubmitQuestionsButton").then((arg12) => {
                scheduleSubmit(
                  arg1,
                  "writing",
                  () => {
                    arg12.click();
                  },
                  arg12,
                  false,
                  undefined,
                  true,
                );
              });
            }
          }
          return;
        }
        let value6 = null;
        try {
          value6 =
            iframeCkeWysiwygFrameElement2.contentWindow.document.querySelector("body.cke_editable");
        } catch {
          SharedState.getInstance().set("isAutoWriting", false);
          return;
        }
        if (!value6) {
          SharedState.getInstance().set("isAutoWriting", false);
          if (helper201(arg1, "autoSubmitFeature")) {
            const SubmitQuestionsButtonElement = value4.document.getElementById("SubmitQuestionsButton");
            if (SubmitQuestionsButtonElement) {
              await helper247(value4, "#SubmitQuestionsButton").then((arg12) => {
                scheduleSubmit(
                  arg1,
                  "writing",
                  () => {
                    arg12.click();
                  },
                  arg12,
                  false,
                  undefined,
                  true,
                );
              });
            }
          }
          return;
        }
        const innerText2 = value4.document.querySelector(".journal-prompt").innerText;
        value4.CKEDITOR.instances.Answer.setData(innerText2);
        if (helper201(arg1, "autoSubmitFeature")) {
          const SubmitButtonElement = value4.document.getElementById("SubmitButton");
          if (SubmitButtonElement) {
            await helper247(value4, "#SubmitButton").then((arg12) => {
              scheduleSubmit(
                arg1,
                "writing",
                () => {
                  arg12.click();
                },
                arg12,
                false,
                undefined,
                true,
              );
            });
          }
        }
      }
    }
    const iframeCkeWysiwygFrameElement = value4.document.querySelector("iframe.cke_wysiwyg_frame");
    if (iframeCkeWysiwygFrameElement) {
      let value6 = null;
      try {
        value6 = iframeCkeWysiwygFrameElement.contentWindow.document.querySelector("body.cke_editable");
      } catch {
        SharedState.getInstance().set("isAutoWriting", false);
        return;
      }
      if (!value6) {
        SharedState.getInstance().set("isAutoWriting", false);
        if (helper201(arg1, "autoSubmitFeature")) {
          const SubmitQuestionsButtonElement = value4.document.getElementById("SubmitQuestionsButton");
          if (SubmitQuestionsButtonElement) {
            await helper247(value4, "#SubmitQuestionsButton").then((arg12) => {
              scheduleSubmit(
                arg1,
                "writing",
                () => {
                  arg12.click();
                },
                arg12,
                false,
                undefined,
                true,
              );
            });
          }
        }
        return;
      }
      const innerText2 = value4.document.querySelector(".journal-prompt").innerText;
      if (!innerText2) {
        SharedState.getInstance().set("isAutoWriting", false);
        helper202(arg1, "autoWriteFeature");
        discordEvent("error_occurred", {
          detail: "Writing activity type not supported.",
        });
        return showModal("Not Supported", "This type of writing activity is not supported yet.");
      }
      const value7 = arg1.GM_getValue("autoWriteAiMethod", "aionly");
      if (value7 === "fakeerror") {
        value6.innerHTML = state282;
        value4.CKEDITOR.instances.Answer.setData(state282);
        if (helper201(arg1, "autoSubmitFeature")) {
          const SubmitButtonElement = value4.document.getElementById("SubmitButton");
          if (SubmitButtonElement) {
            await helper247(value4, "#SubmitButton").then((arg12) => {
              scheduleSubmit(
                arg1,
                "writing",
                () => {
                  arg12.click();
                },
                arg12,
                false,
                undefined,
                true,
              );
            });
          }
        }
      } else {
        showToast("\u2B50 Generating text for you...", -1);
        requestJson(arg1, "/api/write", {
          question: innerText2,
          method: value7,
        })
          .then(async (arg12) => {
            const writingHtml = editorHtmlFromText(arg12.text);
            value6.innerHTML = writingHtml;
            value4.CKEDITOR.instances.Answer.setData(writingHtml);
            helper223();
            if (helper201(arg1, "autoSubmitFeature")) {
              const SubmitButtonElement = value4.document.getElementById("SubmitButton");
              if (SubmitButtonElement) {
                await helper247(value4, "#SubmitButton").then((arg13) => {
                  scheduleSubmit(
                    arg1,
                    "writing",
                    () => {
                      arg13.click();
                    },
                    arg13,
                    false,
                    undefined,
                    true,
                  );
                });
              }
            }
          })
          .catch((arg12) => {
            const value8 = arg12?.responseHeaders?.["X-Error-ID"];
            helper223();
            discordEvent("error_occurred", {
              detail: "Auto Write AI failed. ID: " + value8,
            });
            SharedState.getInstance().set("isAutoWriting", false);
            showModal("Writing Request Failed", formatRequestError(arg12));
          });
      }
      return;
    } else {
      SharedState.getInstance().set("isAutoWriting", false);
      if (helper201(arg1, "autoSubmitFeature")) {
        const SubmitQuestionsButtonElement = value4.document.getElementById("SubmitQuestionsButton");
        if (SubmitQuestionsButtonElement) {
          await helper247(value4, "#SubmitQuestionsButton").then((arg12) => {
            scheduleSubmit(
              arg1,
              "writing",
              () => {
                arg12.click();
              },
              arg12,
              false,
              undefined,
              true,
            );
          });
        }
      }
      return;
    }
  } else {
    if (document.location.href.includes("student.ex")) {
      const ckeEditableElement = document.querySelector(".cke_editable");
      if (ckeEditableElement) {
        SharedState.getInstance().set("isAutoWriting", true);
        const promptElement = document.querySelector(
          "[data-testid='question-instruction-element']",
        );
        const innerText2 = promptElement ? helper366(promptElement) : "";
        const writingContainer = promptElement?.closest(".wnr-ccquestion-item-item-container") ?? document;
        const writingContext = Array.from(writingContainer.querySelectorAll(".wnr-ccquestion-item-passage-section")).map(helper366).filter(Boolean).join("\n\n");
        if (!innerText2) {
          SharedState.getInstance().set("isAutoWriting", false);
          return showModal("Not Supported", "This type of writing activity is not supported yet.");
        }
        const value4 = arg1.GM_getValue("autoWriteAiMethod", "aionly");
        if (value4 === "fakeerror") {
          const value5 = Object.keys(window.NGCKEDITOR.instances)[0];
          window.NGCKEDITOR.instances[value5]?.setData(state282);
          await new Promise((resolve2) => {
            return setTimeout(resolve2, 1000);
          });
          if (helper201(arg1, "autoSubmitFeature")) {
            const value6 = Array.from(document.querySelectorAll("#nav-footer-bar button"))?.find(
              (arg12) => {
                return arg12.innerText.toLowerCase().includes("submit");
              },
            );
            if (value6) {
              scheduleSubmit(
                arg1,
                "writing",
                () => {
                  value6.click();
                },
                null,
                true,
              );
            }
          }
        } else {
          showToast("\u2B50 Generating text for you...", -1);
          requestJson(arg1, "/api/write", {
            question: innerText2,
            method: value4,
            ...(writingContext ? {context: writingContext} : {}),
          })
            .then(async (arg12) => {
              const value5 = Object.keys(window.NGCKEDITOR.instances)[0];
              window.NGCKEDITOR.instances[value5]?.setData(editorHtmlFromText(arg12?.text));
              helper223();
              await new Promise((resolve2) => {
                return setTimeout(resolve2, 1000);
              });
              if (helper201(arg1, "autoSubmitFeature")) {
                const value6 = Array.from(document.querySelectorAll("#nav-footer-bar button"))?.find(
                  (arg13) => {
                    return arg13.innerText.toLowerCase().includes("submit");
                  },
                );
                if (value6) {
                  scheduleSubmit(
                    arg1,
                    "writing",
                    () => {
                      value6.click();
                    },
                    null,
                    true,
                  );
                }
              }
            })
            .catch((arg12) => {
              const value5 = arg12?.responseHeaders?.["X-Error-ID"];
              helper223();
              SharedState.getInstance().set("isAutoWriting", false);
              discordEvent("error_occurred", {
                detail: "Auto Write AI failed. ID: " + value5,
              });
              showModal("Writing Request Failed", formatRequestError(arg12));
            });
        }
        return;
      }
    }
  }
}
/* CllhFPt */
function scheduleAdvance(arg1, arg2, arg3) {
  const value2 = SharedState.getInstance().get("isAutoAdvanceScheduled");
  if (value2) {
    return;
  }
  SharedState.getInstance().set("isAutoAdvanceScheduled", true);
  helper252(arg1);
  const value3 = arg3 || "default",
    handler = (arg12, arg22) => {
      const value13 = "" + arg12 + "-" + value3,
        value14 = arg1.GM_getValue(value13, undefined);
      if (value14 !== undefined) {
        return value14;
      }
      if (value3 === "default") {
        return arg1.GM_getValue(arg12, arg22);
      }
      return arg22;
    },
    value4 = handler("autoAdvanceMinDelayTime", "sec"),
    value5 = handler("autoAdvanceMaxDelayTime", "sec"),
    value6 = handler("autoAdvanceMinDelay", 0),
    value7 = handler("autoAdvanceMaxDelay", 0),
    value8 = helper212(value6, value7, value4, value5);
  let value9 = value8;
  const value10 = arg1.GM_getValue("autoAdvanceShowTimer", "false") === "true";
  if (value10 && value8 > 0) {
    showToast("Advancing in " + Math.ceil(value9 / 1000) + " seconds...", -1);
  }
  const value11 = Date.now() + value8,
    value12 = workerInterval(() => {
      helper252(arg1);
      value9 = Math.max(0, value11 - Date.now());
      if (value10 && value8 > 0) {
        helper222("Advancing in " + Math.ceil(value9 / 1000) + " seconds...");
      }
      if (value9 <= 0) {
        helper223();
        value12();
        SharedState.getInstance().set("isAutoAdvanceScheduled", false);
        arg2();
      }
    }, 100);
}
/* SPmGG3d → KrFR2d */
async function helper283(arg1, arg2, arg3) {
  if (helper284()) {
    return;
  }
  helper285(true);
  return scheduleAdvance(
    arg1,
    () => {
      arg2.click();
    },
    arg3,
  );
}
/* MM6MOn */
function helper284() {
  return SharedState.getInstance().get("alreadyRedirecting") || false;
}
/* h9b48iR */
function helper285(arg1) {
  SharedState.getInstance().set("alreadyRedirecting", arg1);
  setTimeout(() => {
    SharedState.getInstance().set("alreadyRedirecting", false);
  }, 2500);
}
const ungradedAnswerNoticeShownSetting = "ungradedAnswerNoticeShown";
/* xsPBVI */
function helper286(arg1) {
  helper287(arg1);
  helper288(arg1);
  helper289();
}
/* xjMHRhg */
function helper287(arg1) {
  if (!document.location.href.includes("core.learn")) {
    return;
  }
  const value2 = globalThis.frames[0]?.document?.getElementById("iFramePreview");
  if (!value2) {
    return;
  }
  const value3 = document.getElementById("activity-title")?.textContent;
  if (!value3 || value3.includes("Assignment") || helper259(value3)) {
    return;
  }
  const value4 = value2.contentDocument?.querySelectorAll(".answer-choice-button");
  if (value4 && value4.length > 0) {
    if (!arg1.GM_getValue(ungradedAnswerNoticeShownSetting, false)) {
      arg1.GM_setValue(ungradedAnswerNoticeShownSetting, true);
      showToast(
        "Why is Nexus getting answers wrong? These instructional activities are ungraded. They only count for completion, so Nexus answers them randomly on purpose to keep things moving.",
        15000,
      );
    }
    const value7 = Math.floor(Math.random() * value4.length),
      value8 = value4[value7];
    value8.click();
  }
  const value5 = value2.contentDocument?.querySelector(".done-start");
  if (value5) {
    try {
      value5.click();
    } catch (error2) {}
  }
  const value6 = helper261();
  if (!value6 || !value6.Frame || !value6.FrameChain) {
    return;
  }
  if (!helper204(value2)) {
    return;
  }
  return value6.Frame.check();
}
/* tTIoH_b */
function helper288(arg1) {
  if (!document.location.href.includes("core.learn")) {
    return;
  }
  const activityTitleElement = document.getElementById("activity-title"),
    value2 = activityTitleElement ? activityTitleElement.textContent : null;
  if (!value2 || (value2 !== "Vocabulary" && value2 !== "Vocabulario")) {
    return;
  }
  const value3 = globalThis.frames[0];
  if (!value3) {
    return;
  }
  const uibtnUibtnArrowNextElement = value3.document.querySelector(".uibtn.uibtn-arrow-next");
  if (
    uibtnUibtnArrowNextElement &&
    !uibtnUibtnArrowNextElement.classList.contains("disabled") &&
    !uibtnUibtnArrowNextElement.classList.contains("hidden")
  ) {
    if (helper201(arg1, "autoAdvanceFeature")) {
      return scheduleAdvance(arg1, () => {
        uibtnUibtnArrowNextElement.click();
      });
    }
    return;
  }
  const value4 = value3.document.getElementsByClassName("word-background")[0].value,
    value5 = value3.document.getElementsByClassName("word-textbox")[0];
  if (value5.value !== value4) {
    value5.value = value4;
    value5.dispatchEvent(new Event("keyup"));
  }
  Array.from(value3.document.getElementsByClassName("playbutton")).forEach((item) => {
    item.click();
  });
}
/* RHC3dXg */
function helper289(arg1) {
  if (document.location.href.includes("core.learn")) {
    const activityTitleElement = document.getElementById("activity-title"),
      value2 = activityTitleElement ? activityTitleElement.textContent : null;
    if (!value2 || helper259(value2)) {
      return;
    }
    if (!globalThis.frames[0] || !globalThis.frames[0]?.document) {
      return;
    }
    const value3 = globalThis.frames[0]?.document?.getElementById("iFramePreview");
    if (!helper204(value3)) {
      return;
    }
    try {
      if (value3.contentWindow && value3.contentWindow?.document) {
        const element2 = value3.contentWindow.document.querySelector('iframe[src*="interactiveFrame"]');
        if (element2 && element2.contentWindow) {
          const contentWindow2 = element2.contentWindow,
            value4 = contentWindow2 && contentWindow2._ifUtils;
          if (value4 && typeof value4.completeTask === "function") {
            value4.completeTask();
          }
        }
        const element3 = value3.contentWindow.document.querySelector("[taskid]");
        if (element3) {
          const attribute = element3.getAttribute("taskid");
          globalThis.frames[0].API.Frame.completeTask(attribute);
        }
      }
    } catch (error2) {}
  } else {
    if (document.location.href.includes("student.ex")) {
      const element2 = document.querySelector(".wnr-ccpassage-iframeInteractive-activity-frame");
      if (!element2) {
        return;
      }
      const attribute = element2.getAttribute("data-componentid");
      if (!attribute) {
        return;
      }
      (0, globalThis.postMessage)(
        {
          componentId: attribute,
          name: "completed",
        },
        "*",
      );
    }
  }
}
/* PXBrAAR */
function helper290(arg1) {
  const value2 = SharedState.getInstance().get("isAutoProjecting");
  if (value2) {
    return;
  }
  if (document.location.href.includes("student.ex")) {
    const value6 = document.getElementById("activity-title")?.textContent;
    if (!value6 || (!value6.includes("Project") && !value6.includes("Lab Report"))) {
      return;
    }
    SharedState.getInstance().set("isAutoProjecting", true);
    const studentPlayerElement = document.getElementById("student-player");
    if (!studentPlayerElement) {
      showModal("Internal Server Error", "Failed to find student player.");
      return;
    }
    const value7 = helper251(studentPlayerElement);
    if (!value7) {
      showModal("Internal Server Error", "Failed to access student player.");
      return;
    }
    let value8 = value7,
      count2 = 0;
    while (value8 && count2 < 30) {
      if (value8.memoizedProps?.reviewMode) {
        return;
      }
      if (value8.memoizedProps?.value?.submitTake) {
        value8.memoizedProps.value.submitTake();
        showToast("\u2B50 Successfully skipped project!", 2000);
        return;
      }
      if (!value8.return) {
        break;
      }
      value8 = value8.return;
      count2++;
    }
    return showModal("Internal Server Error", "Failed to submit project.");
  }
  const stageFrameElement = document.getElementById("stageFrame");
  if (!stageFrameElement || !stageFrameElement.contentDocument || !stageFrameElement.contentWindow) {
    return;
  }
  const fileUploadElement = stageFrameElement.contentDocument.getElementById("fileUpload");
  if (!fileUploadElement || !fileUploadElement.files) {
    return;
  }
  SharedState.getInstance().set("isAutoProjecting", true);
  const filesElement = stageFrameElement.contentDocument.getElementById("files");
  if (fileUploadElement.files.length > 0 || filesElement.children.length > 0) {
    const SubmitAndExitElement2 = stageFrameElement.contentDocument.getElementById("SubmitAndExit");
    if (!SubmitAndExitElement2) {
      throw Error("Submit button not found");
    }
    if (helper201(arg1, "autoSubmitFeature")) {
      pollCondition(() => {
        return !SubmitAndExitElement2.disabled && !SubmitAndExitElement2.classList.contains("disabled");
      }).then(() => {
        scheduleSubmit(
          arg1,
          "project",
          () => {
            return SubmitAndExitElement2.click();
          },
          SubmitAndExitElement2,
        );
      });
    }
    return;
  }
  const value3 = new stageFrameElement.contentWindow.File([helper211(10.3)], "Project.pdf", {
      type: "application/pdf",
    }),
    value4 = new stageFrameElement.contentWindow.DataTransfer();
  value4.items.add(value3);
  fileUploadElement.files = value4.files;
  const value5 = new stageFrameElement.contentWindow.Event("change", {
    bubbles: true,
  });
  fileUploadElement.dispatchEvent(value5);
  const SubmitAndExitElement = stageFrameElement.contentDocument.getElementById("SubmitAndExit");
  if (helper201(arg1, "autoSubmitFeature")) {
    pollCondition(() => {
      return !SubmitAndExitElement.disabled && !SubmitAndExitElement.classList.contains("disabled");
    }).then(() => {
      scheduleSubmit(
        arg1,
        "project",
        () => {
          return SubmitAndExitElement.click();
        },
        SubmitAndExitElement,
      );
    });
  }
}
/* XNTUMi */
function helper291() {
  if (!document.location.href.includes("core.learn")) {
    return;
  }
  try {
    const value2 = globalThis.frames[0],
      value3 = value2?.document?.getElementById("invis-o-div");
    if (value3) {
      value3.remove();
    }
  } catch {}
}
/* x2NNAHA */
function helper292() {
  const value2 = navigator.mediaDevices;
  if (!value2 || value2.__nexusHijacked) {
    return;
  }
  const value3 = value2.getUserMedia.bind(value2);
  value2.getUserMedia = async (arg1) => {
    if (!arg1?.audio) {
      return value3(arg1);
    }
    const value4 = window.AudioContext || window.webkitAudioContext,
      value5 = new value4(),
      value6 = value5.createMediaStreamDestination(),
      value7 = value5.createOscillator(),
      value8 = value5.createGain();
    value8.gain.value = 0.0005;
    value7.connect(value8).connect(value6);
    value7.start();
    return value6.stream;
  };
  value2.__nexusHijacked = true;
}
const state293 = (arg1) => {
  return new Promise((resolve2) => {
    return setTimeout(resolve2, arg1);
  });
};
/* viSmYW → SvyIyn */
async function helper294(arg1, arg2 = 5000) {
  const value2 = Date.now();
  while (Date.now() - value2 < arg2) {
    const element2 = document.querySelector(arg1);
    if (element2 && !element2.disabled) {
      return element2;
    }
    await state293(80);
  }
  return null;
}
/* dsWLMk0 → NUBN4W */
async function interactWithRecorder() {
  helper292();
  const lrnBtnLrnAudioButtonLrnRecordElement = document.querySelector(
    ".lrn_btn.lrn_audio_button.lrn_record",
  );
  if (!lrnBtnLrnAudioButtonLrnRecordElement) {
    return;
  }
  lrnBtnLrnAudioButtonLrnRecordElement.click();
  const value2 = await helper294(".lrn-audio-confirm", 1500);
  if (value2) {
    value2.click();
  }
  const value3 = await helper294(".lrn_btn.lrn_audio_button.lrn_stop_recording", 5000);
  if (!value3) {
    return;
  }
  await state293(2500);
  value3.click();
  const value4 = await helper294("#player-button", 8000);
  if (!value4) {
    return;
  }
  value4.click();
  await state293(800);
  const footerNextElement = document.getElementById("footer-next");
  if (footerNextElement && !footerNextElement.disabled) {
    footerNextElement.click();
  }
}
/* xArNw7b → BBD6JP */
async function handleSpeakingActivity(arg1) {
  if (document.location.href.includes("student.ex")) {
    const lrnBtnLrnAudioButtonLrnRecordElement = document.querySelector(
      ".lrn_btn.lrn_audio_button.lrn_record",
    );
    if (lrnBtnLrnAudioButtonLrnRecordElement) {
      const value10 =
          lrnBtnLrnAudioButtonLrnRecordElement
            .closest("[data-reference]")
            ?.getAttribute("data-reference") ||
          lrnBtnLrnAudioButtonLrnRecordElement
            .closest("[data-lrn-widget-container]")
            ?.getAttribute("data-lrn-widget-container") ||
          "present",
        value11 = SharedState.getInstance().get("skippedLearnosityRecorderRef"),
        value12 = arg1.GM_getValue("skipLanguageSpeaking", "disabled");
      if (value12 === "enabled" && value11 !== value10) {
        SharedState.getInstance().set("skippedLearnosityRecorderRef", value10);
        showToast("\u2B50 Skipping pronunciation page...", 2000);
        interactWithRecorder().catch((arg12) => {
          console.error("Nexus: Learnosity recorder skip failed", arg12);
          const value13 =
            document
              .querySelector(".lrn_btn.lrn_audio_button.lrn_record")
              ?.closest("[data-reference]")
              ?.getAttribute("data-reference") || "present";
          if (value13 === value10) {
            SharedState.getInstance().set("skippedLearnosityRecorderRef", null);
          }
        });
      }
      return;
    }
    const value5 = SharedState.getInstance().get("isSkippingSpeakingAssigment"),
      value6 = document.getElementById("activity-title")?.textContent;
    if (!value6 || value5) {
      return;
    }
    if (!document.querySelector(".record-button")) {
      return;
    }
    const value7 = arg1.GM_getValue("skipLanguageSpeaking", "disabled");
    if (value7 === "disabled") {
      return;
    }
    SharedState.getInstance().set("isSkippingSpeakingAssigment", true);
    showToast("\u2B50 Skipping language speaking activity...", -1);
    const studentPlayerElement = document.getElementById("student-player");
    if (!studentPlayerElement) {
      showModal("Internal Server Error", "Failed to find student player for speaking activity.");
      return;
    }
    const value8 = helper251(studentPlayerElement);
    if (!value8) {
      showModal("Internal Server Error", "Failed to access student player.");
      return;
    }
    let value9 = value8,
      count2 = 0;
    while (value9 && count2 < 30) {
      if (value9.memoizedProps?.value?.submitTake) {
        value9.memoizedProps.value.submitTake();
        showToast("\u2B50 Successfully skipped language speaking activity!", 2000);
        return;
      }
      if (!value9.return) {
        break;
      }
      value9 = value9.return;
      count2++;
    }
    return showModal("Internal Server Error", "Failed to submit speaking activity.");
  }
  if (!document.location.href.includes("core.learn")) {
    return;
  }
  const stageFrameElement = document.getElementById("stageFrame");
  if (!stageFrameElement || !stageFrameElement.contentDocument || !helper204(stageFrameElement)) {
    return;
  }
  const value2 = SharedState.getInstance().get("isSkippingSpeakingAssigment"),
    value3 = document.getElementById("activity-title")?.textContent;
  if (!value3 || value2) {
    return;
  }
  const psFormElement = stageFrameElement.contentDocument.getElementById("ps-form");
  if (!psFormElement) {
    return;
  }
  if (psFormElement.getAttribute("action")?.includes("Powerspeak/SubmitAudioAttempt")) {
    const value5 = arg1.GM_getValue("skipLanguageSpeaking", "disabled");
    if (value5 === "enabled") {
      SharedState.getInstance().set("isSkippingSpeakingAssigment", true);
      const value6 = psFormElement.querySelector("#Key")?.value;
      if (!value6) {
        showModal("Internal Server Error", "Failed to get token for speaking activity.");
        return;
      }
      await fetch("" + window.origin + "/ContentViewers/Powerspeak/StoreResponse?token=" + value6, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain",
        },
        body: '<data answer="audio/n" server="//media.powerspeak.edgenuity.com" url="//media.powerspeak.edgenuity.com/audio/audio.mp3"/>',
      });
      if (helper201(arg1, "autoSubmitFeature")) {
        const SubmitButtonElement = stageFrameElement.contentDocument.getElementById("SubmitButton");
        if (SubmitButtonElement) {
          return scheduleSubmit(
            arg1,
            "language",
            () => {
              SubmitButtonElement.click();
            },
            SubmitButtonElement,
            true,
          );
        }
        return;
      }
      return;
    }
  }
  const value4 = window.initialization.InitialLaunchData.ContextID;
  if (psFormElement.innerText.includes("Submitted") && value4) {
    if (helper201(arg1, "autoAdvanceFeature")) {
      if (helper284()) {
        return;
      }
      helper285(true);
      return scheduleAdvance(arg1, () => {
        window.location.href = "https://student.edgenuity.com/enrollment/" + value4 + "/coursemap";
      });
    }
    return;
  }
  const activityStatusElement = document.getElementById("activity-status");
  scheduleSubmit(
    arg1,
    "language",
    () => {
      psFormElement.submit();
    },
    activityStatusElement,
    true,
  );
}
/* JbNFRTK */
function helper295(arg1) {
  try {
    if (!arg1._nexusSkipped) {
      try {
        Object.defineProperty(arg1, "ended", {
          configurable: true,
          get: () => {
            return true;
          },
        });
        Object.defineProperty(arg1, "currentTime", {
          configurable: true,
          get: () => {
            return Number.isFinite(arg1.duration) ? arg1.duration : 0;
          },
          set: () => {},
        });
      } catch {}
      arg1._nexusSkipped = true;
    }
    arg1.dispatchEvent(new Event("ended"));
    arg1.dispatchEvent(new Event("timeupdate"));
    const container = arg1.closest(".video-js"),
      value2 = container?.player;
    if (value2 && typeof value2.trigger === "function") {
      try {
        value2.trigger("timeupdate");
        value2.trigger("ended");
      } catch {}
    }
  } catch {}
}
/* r2Yr4iX */
function handleVideoControls(arg1) {
  const value2 = arg1.GM_getValue("videoControlsSkipper", undefined);
  if (value2 !== undefined) {
    return value2 === "enabled";
  }
  return arg1.GM_getValue("skipVideosExFeature", undefined) === true;
}
/* SM_XHP */
function helper296(arg1) {
  if (!document.location.href.includes("student.ex") || !document.location.href.includes("attempt")) {
    return;
  }
  const value2 = handleVideoControls(arg1),
    value3 = arg1.GM_getValue("videoControlsSpeed", "100%"),
    value4 = parseInt(String(value3).replace("%", ""), 10) || 100,
    value5 = value4 / 100,
    elements = document.querySelectorAll("video"),
    filtered = Array.from(elements).filter((item) => {
      return helper204(item);
    });
  filtered.forEach((item) => {
    if (helper201(arg1, "autoAdvanceMuteVideos") && !item.muted) {
      item.muted = true;
    }
    if (value2) {
      if (!item.ended) {
        helper295(item);
      }
    } else {
      if (item.playbackRate !== value5) {
        item.playbackRate = value5;
      }
      if (item.paused && !item.ended) {
        item.play().catch(() => {});
      }
    }
  });
}
/* MdYM2E */
function helper297() {
  document.title = "Edgenuity";
  const elements = document.querySelectorAll(".course-title");
  elements.forEach((item) => {
    item.style.filter = "blur(8px)";
  });
  const profileButtonElement = document.querySelector(".profile-button");
  if (profileButtonElement) {
    profileButtonElement.style.filter = "blur(8px)";
  }
  const navbarTitleElement = document.querySelector(".navbar-title");
  if (navbarTitleElement) {
    navbarTitleElement.style.filter = "blur(8px)";
  }
  const userTitleElement = document.querySelector(".user-title");
  if (userTitleElement) {
    userTitleElement.style.filter = "blur(8px)";
  }
  const profileContainerElement = document.querySelector(".profile-container");
  if (profileContainerElement) {
    profileContainerElement.style.filter = "blur(8px)";
  }
  const navDaveElement = document.querySelector(".nav.dave");
  if (navDaveElement) {
    navDaveElement.style.filter = "blur(8px)";
  }
  const courseElement = document.querySelector(".course");
  if (courseElement) {
    courseElement.style.filter = "blur(8px)";
  }
  const element2 = document.querySelector(".MuiTypography-root.MuiTypography-h1.css-175o8nn");
  if (element2) {
    element2.style.filter = "blur(8px)";
  }
  const element3 = document.querySelector(".MuiTypography-root.MuiTypography-body1.css-1y6chvi");
  if (element3) {
    element3.style.filter = "blur(8px)";
  }
  const cssV0sgdnElement = document.querySelector(".css-v0sgdn");
  if (cssV0sgdnElement) {
    cssV0sgdnElement.style.filter = "blur(8px)";
  }
  const courseTitleElement = document.getElementById("course-title");
  if (courseTitleElement) {
    courseTitleElement.style.filter = "blur(8px)";
  }
  const css1k55ln7Element = document.querySelector(".css-1k55ln7");
  if (css1k55ln7Element) {
    css1k55ln7Element.style.filter = "blur(8px)";
  }
}
const state298 = "nexusReviewed:";
/* e6bCev */
function helper299(arg1) {
  try {
    return globalThis.sessionStorage.getItem(state298 + arg1) === "1";
  } catch {
    return false;
  }
}
/* CwO36c_ */
function helper300(arg1) {
  try {
    globalThis.sessionStorage.setItem(state298 + arg1, "1");
  } catch {}
}
let state301 = false,
  state302 = null;
const state303 = new Map(),
  state304 = 15;
/* qQbBQe */
function helper305() {
  return SharedState.getInstance().get("reviewSaveEnabled") !== false;
}
/* javH_S */
function helper306() {
  return new RegExp("\\/assessment\\/\\d+\\/conclusion", "").test(window.location.pathname);
}
/* INq0Db */
function helper307() {
  return new RegExp("\\/attempt\\/[^/]+\\/review", "").test(window.location.pathname);
}
/* KYfyaE */
function helper308() {
  return (
    window.location.pathname.match(new RegExp("\\/assessment\\/(\\d+)\\/conclusion", ""))?.[1] ?? null
  );
}
/* JK4dQ7p */
function helper309() {
  return helper308();
}
/* _Fbq7q6 */
function helper310() {
  const value2 = document.querySelector("[data-testid='attempt-summary']")?.textContent || "";
  return value2.includes("You have passed") || value2.includes("answered all the questions correctly");
}
/* pqkUcv */
function helper311() {
  return document.querySelector("[data-activity-id]")?.getAttribute("data-activity-id") ?? null;
}
/* ILfySv */
function helper312() {
  return helper311();
}
/* mgS4eKH */
function helper313() {
  const value2 = window.location.pathname.match(new RegExp("\\/enrollment\\/([^/]+)\\/", ""))?.[1],
    value3 = helper311();
  if (!value2 || !value3) {
    return null;
  }
  return (
    "" +
    window.location.origin +
    "/learning/enrollment/" +
    value2 +
    "/assessment/" +
    value3 +
    "/conclusion"
  );
}
/* DAR3Vm */
function helper314() {
  return (
    Array.from(document.querySelectorAll("button")).find((item) => {
      return item.textContent?.trim() === "Review";
    }) ?? null
  );
}
/* FDO8Bmv */
function helper315(arg1) {
  const attribute = arg1.getAttribute("data-reference");
  if (!attribute) {
    return null;
  }
  if (arg1.querySelector(".lrn_mcq")) {
    const filtered = Array.from(arg1.querySelectorAll("li.lrn-mcq-option.lrn_correct input.lrn-input"))
      .map((item) => {
        return item.value;
      })
      .filter((item) => {
        return item !== "";
      });
    if (!filtered.length) {
      return null;
    }
    return {
      type: "mcq",
      questionId: attribute,
      answerValues: filtered,
    };
  }
  return null;
}
/* Lu2JQq → ybiBa4w */
async function helper316(arg1, arg2 = 4000) {
  const value2 = globalThis.performance.now();
  while (globalThis.performance.now() - value2 < arg2) {
    const value3 = Array.from(document.querySelectorAll(".learnosity-item[data-reference]")).some(
      (item) => {
        return !arg1.has(item.getAttribute("data-reference"));
      },
    );
    if (value3) {
      return;
    }
    await helper239(150);
  }
}
/* bQYr_r → cg6GNKa */
async function helper317() {
  const lookup = new Map(),
    handler = () => {
      document.querySelectorAll(".learnosity-item[data-reference]").forEach((item) => {
        const value3 = helper315(item);
        if (value3 && !lookup.has(value3.questionId)) {
          lookup.set(value3.questionId, value3);
        }
      });
    };
  await waitForElement(".learnosity-item[data-reference]").catch(() => {
    return null;
  });
  await helper239(300);
  handler();
  const footerBarElement = document.querySelector("#footer-bar"),
    value2 = footerBarElement
      ? Array.from(footerBarElement.querySelectorAll("ul li button[id^='segment-']"))
      : [];
  for (const item of value2) {
    if (item.getAttribute("aria-current") === "true") {
      continue;
    }
    const uniqueValues = new Set(
      Array.from(document.querySelectorAll(".learnosity-item[data-reference]")).map((item2) => {
        return item2.getAttribute("data-reference");
      }),
    );
    item.click();
    await helper316(uniqueValues);
    await helper239(200);
    handler();
  }
  return Array.from(lookup.values());
}
/* fqHOwci → kmtsMO4 */
async function storeAnswers(arg1, arg2) {
  const value2 = helper313();
  showToast("" + config.BRAND_NAME + ": Reviewing all the answers...", -1);
  try {
    const value3 = await helper317();
    if (value3.length) {
      await requestJson(arg1, "/api/answers/store", {
        answers: value3,
      }).catch((arg12) => {
        console.error("" + config.BRAND_NAME + ": storing reviewed answers failed", arg12);
      });
    }
  } catch (error2) {
    console.error("" + config.BRAND_NAME + ": review scrape failed", error2);
  } finally {
    helper300(arg2);
    helper223();
    if (value2) {
      window.location.href = value2;
    }
  }
}
/* _bXYjP */
function helper318() {
  if (!helper305()) {
    return false;
  }
  if (!helper306() || !helper310()) {
    return false;
  }
  const value2 = helper309();
  return !!value2 && !helper299(value2);
}
/* KW3IZ0 */
function helper319(arg1) {
  if (!helper305()) {
    return;
  }
  if (state301) {
    return;
  }
  if (helper307()) {
    const value2 = helper312();
    if (!value2 || helper299(value2)) {
      return;
    }
    state301 = true;
    void storeAnswers(arg1, value2).finally(() => {
      state301 = false;
    });
    return;
  }
  if (helper306()) {
    const value2 = helper309();
    if (!value2 || helper299(value2)) {
      return;
    }
    if (!helper310()) {
      return;
    }
    const value3 = helper314();
    if (value3) {
      if (state302 !== value2) {
        state302 = value2;
        value3.click();
      }
      return;
    }
    const value4 = (state303.get(value2) ?? 0) + 1;
    state303.set(value2, value4);
    if (value4 >= state304) {
      helper300(value2);
    }
  }
}
/* LuKIr4 */
function helper320() {
  return SharedState.getInstance().get("alreadyRedirecting") || false;
}
/* IqKE9q */
function helper321(arg1) {
  SharedState.getInstance().set("alreadyRedirecting", arg1);
  setTimeout(() => {
    SharedState.getInstance().set("alreadyRedirecting", false);
  }, 2500);
}
/* KUkRkk */
function helper322(arg1, arg2, arg3) {
  const value2 = arg2 ?? "__unknown__",
    value3 = SharedState.getInstance().get("lastLoggedActivityName");
  if (value3 === value2) {
    return;
  }
  SharedState.getInstance().set("lastLoggedActivityName", value2);
  discordEvent(arg1, {
    activity_name: arg2,
    score: arg3,
  });
}
/* WqTfs2w */
function helper323(arg1) {
  const value2 = window.initialization?.InitialLaunchData?.ContextID;
  if (!value2) {
    return;
  }
  if (helper320()) {
    return;
  }
  helper321(true);
  document.getElementById("activity-title")?.textContent?.trim();
  scheduleAdvance(arg1, () => {
    const value3 = "https://student.edgenuity.com/enrollment/" + value2 + "/coursemap";
    window.location.href = value3;
  });
}
/* ewg5Glt → Wo9cIC */
async function helper324(arg1, arg2) {
  const value2 = state255;
  let count2 = 0,
    value3 = arg2.scrollHeight;
  while (true) {
    const elements = arg1.querySelectorAll(".ActivityTile.card"),
      items2 = Array.from(elements);
    let value4 = items2.findIndex((arg12) => {
      return arg12.classList.contains("ActivityTile-status-current");
    });
    value4 < 0 ? (value4 = -1) : value4--;
    for (let index2 = value4 + 1; index2 < items2.length; index2++) {
      const value6 = items2[index2];
      if (value6.classList.contains("ActivityTile-status-completed")) {
        continue;
      }
      let flag = false;
      const cardBodyElement = value6.querySelector(".card-body");
      if (cardBodyElement && new RegExp("locked|secure", "i").test(cardBodyElement.textContent || "")) {
        flag = true;
      }
      if (value6.textContent?.toLowerCase().includes("waiting for")) {
        flag = true;
      }
      if (value6.classList.contains("ActivityTile-status-gated")) {
        flag = true;
      }
      if (value6.classList.contains("text-white-50")) {
        flag = true;
      }
      if (!flag) {
        return value6;
      }
    }
    const value5 = arg2.scrollTop + arg2.clientHeight >= arg2.scrollHeight - 5;
    if (value5) {
      break;
    }
    arg2.scrollTop = arg2.scrollTop + 250;
    count2++;
    await new Promise((resolve2) => {
      return setTimeout(resolve2, 1000);
    });
    if (arg2.scrollHeight > value3) {
      value3 = arg2.scrollHeight;
    }
    if (count2 > value2) {
      break;
    }
  }
  return null;
}
/* nU_x_Y → b9bYaK */
async function helper325(arg1, arg2) {
  const value2 = state255;
  let count2 = 0,
    value3 = arg2.scrollHeight;
  while (true) {
    const elements = arg1.querySelectorAll(".ActivityTile.card"),
      items2 = Array.from(elements);
    let value4 = items2.findIndex((arg12) => {
      return arg12.classList.contains("ActivityTile-status-current");
    });
    value4 < 0 ? (value4 = -1) : value4--;
    for (let index2 = value4 + 1; index2 < items2.length; index2++) {
      const value6 = items2[index2];
      if (value6.classList.contains("ActivityTile-status-completed")) {
        continue;
      }
      let flag = false;
      const cardBodyElement = value6.querySelector(".card-body");
      if (cardBodyElement && new RegExp("locked|secure", "i").test(cardBodyElement.textContent || "")) {
        flag = true;
      }
      if (value6.textContent?.toLowerCase().includes("waiting for")) {
        flag = true;
      }
      if (value6.classList.contains("ActivityTile-status-gated")) {
        flag = true;
      }
      if (value6.classList.contains("text-white-50")) {
        flag = true;
      }
      if (flag) {
        continue;
      }
      if (helper259(value6.textContent?.trim() || "")) {
        return value6;
      }
    }
    const value5 = arg2.scrollTop + arg2.clientHeight >= arg2.scrollHeight - 5;
    if (value5) {
      break;
    }
    arg2.scrollTop = arg2.scrollTop + 250;
    count2++;
    await new Promise((resolve2) => {
      return setTimeout(resolve2, 1000);
    });
    if (arg2.scrollHeight > value3) {
      value3 = arg2.scrollHeight;
    }
    if (count2 > value2) {
      break;
    }
  }
  return null;
}
let state326 = false;
const state327 = "00000000-0000-0000-0000-000000000000";
/* fWHNd5 */
function helper328(arg1, arg2) {
  const value2 = "edgRealm_" + arg2,
    value3 = document.querySelector("a.ActivityTile[href]")?.getAttribute("href") || "",
    value4 = value3.match(new RegExp("\\/\\/(r\\d+)\\.core\\.learn\\.edgenuity\\.com", "i"));
  if (value4) {
    arg1.GM_setValue(value2, value4[1]);
    return value4[1];
  }
  const value5 = arg1.GM_getValue(value2, "");
  return value5 || null;
}
/* ruRv1Ts */
function helper329(arg1, arg2) {
  if (!Array.isArray(arg1)) {
    return undefined;
  }
  for (const item of arg1)
    if (Array.isArray(item?.children) && item.children.length > 0) {
      const value2 = helper329(item.children, arg2);
      if (value2) {
        return value2;
      }
    } else {
      if (item?.courseNodeKey && item.state !== 4 && item.state !== 8) {
        if (!arg2) {
          return item.courseNodeKey;
        }
        const value2 = String(item.objectType || "").toUpperCase();
        if (value2 === "AQ" || value2 === "AT" || value2 === "AC") {
          return item.courseNodeKey;
        }
      }
    }
  return undefined;
}
/* o90gVpr */
function helper330(arg1, arg2) {
  if (!Array.isArray(arg1)) {
    return undefined;
  }
  for (const item of arg1) {
    if (item?.courseNodeKey === arg2) {
      return item;
    }
    const value2 = helper330(item?.children, arg2);
    if (value2) {
      return value2;
    }
  }
  return undefined;
}
/* pGQhdrV → L6wfzq */
async function fetchEnrollment(context2, arg1, arg2) {
  if (state326) {
    return true;
  }
  state326 = true;
  try {
    const value2 = document.location.pathname.match(
      new RegExp("enrollment\\/([0-9a-f-]{36})", "i"),
    )?.[1];
    if (!value2) {
      return false;
    }
    const value3 = helper328(context2, value2);
    if (!value3) {
      return false;
    }
    const value4 = await fetch(
      "https://" + value3 + ".core.learn.edgenuity.com/lmsapi/sle/api/enrollments/" + value2,
      {
        credentials: "include",
        headers: {
          Accept: "application/json",
        },
      },
    );
    if (!value4.ok) {
      return false;
    }
    const data2 = await value4.json(),
      value5 = data2?.structure;
    let value6;
    if (arg1 || arg2) {
      value6 = helper329(value5, arg1);
    } else {
      const value7 =
          typeof data2?.currentCourseNodeKey === "string" && data2.currentCourseNodeKey !== state327
            ? data2.currentCourseNodeKey
            : undefined,
        value8 = value7 ? helper330(value5, value7) : undefined;
      if (value8?.state === 8) {
        helper202(context2, "autoAdvanceFeature", true);
        discordEvent("error_occurred", {
          detail: "Current activity is locked (API).",
        });
        showModal(
          "Next Activity Locked",
          "The next activity is locked. Auto Advance has been disabled.",
        );
        return false;
      }
      value6 = value7 ?? helper329(value5, false);
    }
    if (value6) {
      helper321(true);
      discordEvent("activity_started", {
        activity_name: undefined,
      });
      document.location.href =
        "https://" +
        value3 +
        ".core.learn.edgenuity.com/player/LTILogin/TryStartActivity?id=" +
        value2 +
        "&activityID=" +
        value6;
      return true;
    }
    helper202(context2, "autoAdvanceFeature", true);
    discordEvent("error_occurred", {
      detail: arg1 ? "No more assessments available (API)." : "No more activities available (API).",
    });
    showModal(
      arg1 ? "No Assessments Found" : "Auto Advance",
      arg1
        ? "No more assessments available. Auto Advance has been disabled."
        : "All activities are completed! Auto Advance has been disabled.",
    );
    return false;
  } catch {
    return false;
  } finally {
    state326 = false;
  }
}
/* Tq7dfrX */
function helper331(arg1) {
  const value2 = arg1.GM_getValue(autoAdvanceSkipLockedSetting, "false"),
    value3 = String(arg1.GM_getValue(autoAdvanceAssessmentsOnlySetting, false)) === "true";
  if (document.hidden) {
    void fetchEnrollment(arg1, value3, value2 === "true");
    return true;
  }
  if (value2 === "true" || value3) {
    const courseTimelineElement = document.querySelector(".course-timeline");
    if (!courseTimelineElement) {
      return false;
    }
    const element2 = courseTimelineElement.querySelector('div[style*="overflow: auto"]');
    if (!element2) {
      return false;
    }
    if (helper320()) {
      return true;
    }
    helper321(true);
    (async () => {
      SharedState.getInstance().set("alreadyRedirecting", true);
      const value4 = value3
        ? await helper325(courseTimelineElement, element2)
        : await helper324(courseTimelineElement, element2);
      if (value4) {
        discordEvent("activity_started", {
          activity_name:
            value4.querySelector(".ActivityTile-title, .card-title")?.textContent?.trim() || undefined,
        });
        helper321(true);
        value4.click();
      } else {
        const value5 = await fetchEnrollment(arg1, value3, value2 === "true");
        if (!value5) {
          SharedState.getInstance().set("alreadyRedirecting", false);
        }
      }
    })();
    return true;
  } else {
    const element2 = document.querySelector(
      "a.ActivityTile-status-current, a.ActivityTile-border-current",
    );
    if (element2) {
      if (helper320()) {
        return true;
      }
      helper321(true);
      scheduleAdvance(arg1, () => {
        discordEvent("activity_started", {
          activity_name:
            element2.querySelector(".card-text")?.textContent?.trim() ||
            element2.querySelector("h4")?.textContent?.trim() ||
            undefined,
        });
        element2.click();
      });
      return true;
    }
    const value4 = Array.from(document.querySelectorAll("a.ActivityTile")).find((item) => {
      if (item.closest(".course-timeline")) {
        return false;
      }
      const classList2 = item.classList;
      if (
        classList2.contains("ActivityTile-status-completed") ||
        classList2.contains("ActivityTile-status-locked") ||
        classList2.contains("ActivityTile-status-gated") ||
        classList2.contains("text-white-50")
      ) {
        return false;
      }
      const cardBodyElement = item.querySelector(".card-body");
      return !(
        cardBodyElement &&
        new RegExp("locked|secure|waiting for", "i").test(cardBodyElement.textContent || "")
      );
    });
    if (value4) {
      if (helper320()) {
        return true;
      }
      helper321(true);
      scheduleAdvance(arg1, () => {
        discordEvent("activity_started", {
          activity_name:
            value4.querySelector(".card-text")?.textContent?.trim() ||
            value4.querySelector("h4")?.textContent?.trim() ||
            undefined,
        });
        value4.click();
      });
      return true;
    }
    const element3 = document.querySelector('a[data-testid="next-activity-button"]');
    if (!element3) {
      void fetchEnrollment(arg1, value3, false);
      return true;
    }
    if (!helper204(element3)) {
      return false;
    }
    if (element3.classList.contains("disabled")) {
      helper202(arg1, "autoAdvanceFeature", true);
      discordEvent("error_occurred", {
        detail: "Next activity is locked.",
      });
      showModal("Next Activity Locked", "Auto advance disabled, no more activities available.");
      return true;
    }
    if (helper320()) {
      return true;
    }
    helper321(true);
    scheduleAdvance(arg1, () => {
      discordEvent("activity_started", {
        activity_name: element3.textContent?.trim() || undefined,
      });
      element3.click();
    });
    return true;
  }
}
/* kYFpNm6 */
function readGrade(arg1) {
  const items2 = Array.from(document.querySelectorAll("span.grade")),
    filtered = items2.filter((item) => {
      return helper204(item);
    }),
    value2 = items2.some((item) => {
      return item.textContent?.toLowerCase().includes("in progress");
    });
  if (filtered.length > 0 && !value2) {
    const value3 = filtered[0]?.textContent?.trim(),
      value4 = document.getElementById("activity-title")?.textContent?.trim(),
      value5 = SharedState.getInstance().get("lastLoggedScore");
    if (value3 && value3 !== value5) {
      SharedState.getInstance().set("lastLoggedScore", value3);
      const value6 = helper259(value4 || "") ? "assessment_completed" : "activity_completed";
      helper322(value6, value4 || undefined, value3);
    }
    helper323(arg1);
    return true;
  }
  return false;
}
/* NlgWRtp */
function helper332(arg1) {
  const value2 = window.frames[0]?.document?.getElementById("home_video_js");
  if (!value2 || !helper204(value2)) {
    return false;
  }
  const value3 = value2.currentTime / value2.duration,
    value4 = globalThis.frames[0]?.API?.Frame?.isComplete?.();
  if (value3 > 0.98 || value4) {
    scheduleAdvance(arg1, () => {
      globalThis.frames[0]?.API?.FrameChain?.nextFrame();
    });
    return true;
  }
  if (value2.paused) {
    value2.play().catch(() => {});
  }
  helper240(arg1);
  return false;
}
/* XWTxJe */
function helper333() {
  const stageFrameElement = document.getElementById("stageFrame");
  if (!stageFrameElement?.contentDocument) {
    return false;
  }
  const value2 =
    stageFrameElement.contentDocument.documentElement?.innerHTML ||
    stageFrameElement.contentDocument.body?.innerHTML ||
    "";
  if (value2.includes("Unable to submit frame chain")) {
    window.location.reload();
    return true;
  }
  return false;
}
/* zXopAU */
function helper334(arg1) {
  const stageFrameElement = document.getElementById("stageFrame");
  if (!stageFrameElement?.contentDocument) {
    return false;
  }
  const journalSuccessMessageElement =
    stageFrameElement.contentDocument.querySelector(".journal-success-message");
  if (journalSuccessMessageElement && helper204(journalSuccessMessageElement)) {
    const value2 = document.getElementById("activity-title")?.textContent?.trim();
    helper322("activity_completed", value2);
    helper323(arg1);
    return true;
  }
  return false;
}
/* FzMuGl */
function helper335(arg1) {
  const value2 = document.getElementById("activity-title")?.textContent;
  if (!value2?.trim()?.toLowerCase()?.includes("explore activity")) {
    return false;
  }
  const element2 = document.querySelector('a[href*="/ContentViewers/Explore/Submit"]');
  if (!element2) {
    return false;
  }
  if (helper320()) {
    return true;
  }
  helper321(true);
  helper322("activity_completed", value2?.trim());
  scheduleAdvance(arg1, () => {
    element2.click();
  });
  return true;
}
/* CZplIb */
function helper336(arg1) {
  const stageFrameElement = document.getElementById("stageFrame");
  if (!stageFrameElement?.contentDocument) {
    return false;
  }
  const overlayPretestAlertElement =
    stageFrameElement.contentDocument.querySelector(".overlay-pretest-alert");
  if (!overlayPretestAlertElement) {
    return false;
  }
  const value2 = overlayPretestAlertElement.textContent?.includes("You have passed");
  if (value2) {
    const value3 = document.getElementById("activity-title")?.textContent?.trim();
    helper322("assessment_completed", value3);
    helper323(arg1);
    return true;
  }
  return true;
}
/* dkLrUw */
function helper337(arg1) {
  const stageFrameElement = document.getElementById("stageFrame");
  if (!stageFrameElement?.contentDocument) {
    return false;
  }
  const elements = stageFrameElement.contentDocument.querySelectorAll(".overlay-attempt-percentage");
  for (const item of Array.from(elements))
    if (!item.classList.contains("overlay-attempt-percentage-low")) {
      const value2 = document.getElementById("activity-title")?.textContent?.trim(),
        value3 = item.textContent?.trim(),
        value4 =
          value3 && new RegExp("\\d", "").test(value3) ? value3.replace("%", "").trim() : undefined;
      helper322("assessment_completed", value2, value4);
      helper323(arg1);
      return true;
    }
  const overlayAttemptClickableElement = stageFrameElement.contentDocument.querySelector(
    ".overlay-attempt-clickable",
  );
  if (overlayAttemptClickableElement && helper204(overlayAttemptClickableElement)) {
    scheduleAdvance(arg1, () => {
      return overlayAttemptClickableElement.click();
    });
    return true;
  }
  return false;
}
/* lllH4u */
function helper338(arg1) {
  const value2 = window.frames[0]?.API;
  if (!value2?.Video?.video) {
    return false;
  }
  const value3 = value2.Video.video;
  if (!value3.muted && helper201(arg1, autoAdvanceMuteVideosSetting)) {
    value3.muted = true;
  }
  if (!value3.paused && helper204(value3)) {
    const value5 = value2.Video.getCurrentTime?.() || 0,
      value6 = value2.Video.totalDuration || value3.duration,
      value7 = value5 / value6;
    if (value7 > 0.98) {
      scheduleAdvance(arg1, () => {
        return value2.FrameChain?.nextFrame();
      });
      return true;
    }
    helper240(arg1);
    return true;
  }
  if (value3.ended) {
    SharedState.getInstance().set("frameBtnWaitStart", null);
    scheduleAdvance(arg1, () => {
      return value2.FrameChain?.nextFrame();
    });
    return true;
  }
  const value4 = globalThis.frames[0]?.document?.getElementById("iFramePreview");
  if (value4 && !helper204(value4)) {
    value3.autoplay = true;
    const value5 = Date.now(),
      value6 = SharedState.getInstance().get("frameBtnWaitStart");
    if (!value6) {
      SharedState.getInstance().set("frameBtnWaitStart", value5);
      return true;
    }
    if (value5 - value6 < 5000) {
      return true;
    }
    SharedState.getInstance().set("frameBtnWaitStart", null);
    const value7 = globalThis.frames[0]?.document?.getElementById(
      "frame" + value2.FrameChain.currentFrame,
    );
    if (value7) {
      value7.click();
    }
    scheduleAdvance(arg1, () => {
      value2.FrameChain?.nextFrame();
    });
    return true;
  } else {
    SharedState.getInstance().set("frameBtnWaitStart", null);
  }
  return false;
}
/* reOZDJ */
function helper339(arg1) {
  if (readGrade(arg1)) {
    return true;
  }
  const value2 = document.getElementById("activity-title")?.textContent;
  if (!value2) {
    return false;
  }
  if (value2.trim() === "Assignment") {
    if (helper332(arg1)) {
      return true;
    }
    return false;
  }
  if (helper333()) {
    return true;
  }
  if (helper334(arg1)) {
    return true;
  }
  if (helper335(arg1)) {
    return true;
  }
  if (helper336(arg1)) {
    return true;
  }
  if (helper337(arg1)) {
    return true;
  }
  try {
    const value3 = window.frames[0]?.API;
    if (!value3?.FrameChain) {
      return false;
    }
    if (helper338(arg1)) {
      return true;
    }
    scheduleAdvance(arg1, () => {
      return value3.FrameChain?.nextFrame();
    });
  } catch (error2) {
    console.error("" + config.BRAND_NAME + ":", error2);
  }
  return true;
}
/* CNgdZV */
function helper340(arg1) {
  const items2 = Array.from(document.querySelectorAll("#nav-footer-bar button")),
    value2 = items2.find((item) => {
      return item.textContent?.trim() === "Finish";
    });
  if (!value2) {
    return false;
  }
  if (value2.disabled) {
    return false;
  }
  if (!helper204(value2)) {
    return false;
  }
  if (helper320()) {
    return true;
  }
  helper283(arg1, value2);
  return true;
}
/* cFz58Vb → pwMi2O */
async function helper341(arg1, arg2) {
  const items2 = Array.from(
    document.querySelectorAll('[data-testid="activity-card"], [data-testid="current-activity-card"]'),
  );
  if (items2.length === 0) {
    SharedState.getInstance().set("alreadyRedirecting", false);
    return;
  }
  const value2 = items2.find((item) => {
    const value5 = item.querySelector('[role="status"]')?.textContent?.trim() ?? "";
    if (value5.includes("Completed") || value5.includes("Disabled") || value5.includes("Locked")) {
      return false;
    }
    if (arg2) {
      return (item.getAttribute("data-assessment-subtype") ?? "") !== "";
    }
    return true;
  });
  if (!value2 && document.hidden) {
    SharedState.getInstance().set("alreadyRedirecting", false);
    return;
  }
  if (!value2) {
    SharedState.getInstance().set("alreadyRedirecting", false);
    helper202(arg1, "autoAdvanceFeature", true);
    const value5 = arg2
      ? "No more assessments available on the coursemap."
      : "No more activities available.";
    discordEvent("error_occurred", {
      detail: value5,
    });
    showModal(
      arg2 ? "No Assessments Found" : "Next Activity Locked",
      "Auto advance disabled, " + value5.toLowerCase(),
    );
    return;
  }
  const items3 = [];
  let value3 = value2.parentElement;
  while (value3) {
    if (
      value3.matches('[data-testid="lesson-container"]') &&
      value3.classList.contains("MuiCollapse-hidden")
    ) {
      items3.unshift(value3);
    }
    value3 = value3.parentElement;
  }
  for (const item of items3) {
    const value5 = item.parentElement?.querySelector("button.MuiCardActionArea-root");
    if (value5) {
      value5.click();
      await new Promise((resolve2) => {
        return setTimeout(resolve2, 600);
      });
    }
  }
  const element2 = value2.querySelector('[data-testid="activity-card-button"]');
  if (!element2) {
    SharedState.getInstance().set("alreadyRedirecting", false);
    return;
  }
  const value4 =
    value2
      .querySelector('[data-testid="activity-title"], [data-testid="assessment-title"]')
      ?.textContent?.trim() || undefined;
  discordEvent("activity_started", {
    activity_name: value4,
  });
  helper321(true);
  scheduleAdvance(arg1, () => {
    return element2.click();
  });
}
/* NnoZfAE */
function helper342(arg1) {
  const element2 = document.querySelector('[data-id="next-activity-button"]');
  if (!element2 || !helper204(element2)) {
    return false;
  }
  if (helper320()) {
    return true;
  }
  const value2 = String(arg1.GM_getValue(autoAdvanceAssessmentsOnlySetting, false)) === "true",
    value3 = arg1.GM_getValue(autoAdvanceSkipLockedSetting, "false");
  if (value2 || value3 === "true") {
    helper321(true);
    helper341(arg1, value2);
    return true;
  }
  if (element2.disabled) {
    return false;
  }
  const value4 = document.getElementById("activity-title")?.textContent?.trim() || undefined;
  helper321(true);
  scheduleAdvance(arg1, () => {
    discordEvent("activity_started", {
      activity_name: value4,
    });
    element2.click();
  });
  return true;
}
/* mDkBL2 */
function helper343(arg1) {
  if (helper318()) {
    return true;
  }
  const element2 = document.querySelector("[data-testid='attempt-summary']");
  if (element2) {
    const value4 = element2.textContent || "";
    if (value4.includes("You have not passed")) {
      const value5 = Array.from(document.querySelectorAll("button")).find((item) => {
        return item.textContent?.trim() === "Try Again";
      });
      if (value5 && !value5.disabled) {
        helper283(arg1, value5);
        return true;
      }
      helper202(arg1, "autoAdvanceFeature", true);
      discordEvent("error_occurred", {
        detail: "No assessment attempts remaining.",
      });
      showModal("No Assessment Attempt", "Auto advance disabled, no assessment attempts available.");
      return true;
    }
    if (
      value4.includes("You have passed") ||
      value4.includes("You answered all the questions correctly")
    ) {
      const value5 = Array.from(document.querySelectorAll("button")).find((item) => {
        return item.textContent?.trim() === "Next Activity";
      });
      if (value5 && !helper320()) {
        const value6 = document.getElementById("activity-title")?.textContent?.trim() || undefined,
          element3 = document.querySelector(
            "[data-testid='score-value'], [data-testid='activity-score'], .css-1gp3j9v",
          ),
          value7 = element3?.textContent?.trim() ?? "",
          value8 = new RegExp("\\d", "").test(value7) ? value7.replace("%", "").trim() : undefined;
        helper321(true);
        helper322("assessment_completed", value6, value8);
        scheduleAdvance(arg1, () => {
          return value5.click();
        });
      }
      return true;
    }
  }
  const value2 = Array.from(document.querySelectorAll("h4, h3, h2"))
      .find((item) => {
        return item.textContent?.includes("What would you like to do next?");
      })
      ?.closest("div"),
    value3 = value2
      ? Array.from(value2.querySelectorAll("button")).find((item) => {
          return item.textContent?.trim() === "Next Activity";
        })
      : Array.from(document.querySelectorAll("button")).find((item) => {
          return item.textContent?.trim() === "Next Activity";
        });
  if (value3 && !helper320()) {
    const value4 = document.getElementById("activity-title")?.textContent?.trim() || undefined,
      element3 = document.querySelector(
        "[data-testid='score-value'], [data-testid='activity-score'], .css-1gp3j9v",
      ),
      value5 = element3?.textContent?.trim() ?? "",
      value6 = new RegExp("\\d", "").test(value5) ? value5.replace("%", "").trim() : undefined;
    helper321(true);
    helper322("assessment_completed", value4, value6);
    scheduleAdvance(arg1, () => {
      return value3.click();
    });
    return true;
  }
  return false;
}
/* nU29PT5 */
function helper344(arg1) {
  if (!window.document.URL.includes("assessment")) {
    return false;
  }
  if (helper343(arg1)) {
    return true;
  }
  const items2 = Array.from(document.querySelectorAll("button.MuiButton-root")),
    value2 = items2.find((item) => {
      const value3 = item.textContent?.trim() ?? "";
      return value3.includes("Begin") || value3 === "Continue";
    });
  if (value2 && !value2.disabled && !helper320()) {
    helper283(arg1, value2);
    return true;
  }
  const element2 = document.querySelector("svg[data-icon='lock-keyhole']");
  if (element2) {
    helper202(arg1, "autoAdvanceFeature", true);
    discordEvent("error_occurred", {
      detail: "Assessment is locked.",
    });
    showModal("Assessment Locked", "Auto advance disabled, assessment is locked.");
    return true;
  }
  return false;
}
/* CxCILc */
function helper345(arg1) {
  const element2 = document.getElementById("activity-conclusion-next-activity-button");
  if (!element2 || !helper204(element2) || helper320()) {
    return false;
  }
  const css1x36d04PendingElement = document.querySelector(".css-1x36d04-Pending"),
    value2 =
      document.querySelector(state258) ||
      document.querySelector("[data-testid='score-value']") ||
      document.querySelector("[data-testid='activity-score']") ||
      Array.from(
        document.querySelectorAll(
          "h1, h2, h3, [class*='score'], [class*='Score'], [class*='grade'], [class*='Grade']",
        ),
      ).find((item) => {
        return helper204(item) && new RegExp("\\d+%", "").test(item.textContent || "");
      });
  (!!value2 && helper204(value2) && new RegExp("\\d", "").test(value2.textContent || "")) ||
    (!!css1x36d04PendingElement && helper204(css1x36d04PendingElement));
  const value3 = document.getElementById("activity-title")?.textContent?.trim() || undefined,
    value4 = value2 && helper204(value2) ? value2.textContent.trim() : undefined,
    value5 = value4 && new RegExp("\\d", "").test(value4) ? value4.replace("%", "").trim() : undefined;
  helper321(true);
  scheduleAdvance(arg1, () => {
    const value6 = helper259(value3 || "") ? "assessment_completed" : "activity_completed";
    discordEvent(value6, {
      activity_name: value3,
      score: value5,
    });
    element2.click();
  });
  return true;
}
/* TKJCyT */
function helper346(arg1) {
  const value2 = document.getElementById("activity-title")?.textContent;
  if (!value2) {
    return false;
  }
  if (helper259(value2)) {
    return false;
  }
  const value3 = Array.from(
    document.getElementById("nav-footer-bar")?.querySelectorAll("button") || [],
  ).find((item) => {
    return item.textContent?.includes("Next");
  });
  if (!value3) {
    return false;
  }
  if (value3.disabled) {
    return false;
  }
  if (!helper204(value3)) {
    return false;
  }
  if (value3.classList.contains("Mui-disabled")) {
    return false;
  }
  scheduleAdvance(arg1, () => {
    value3.click();
  });
  return true;
}
/* YciddXS */
function helper347(arg1) {
  if (!document.location.href.includes("attempt")) {
    return;
  }
  const elements = document.querySelectorAll("video"),
    filtered = Array.from(elements).filter((item) => {
      return helper204(item);
    });
  filtered.forEach((item) => {
    if (item.paused && !item.ended) {
      item.play();
    }
    if (!item.muted && helper201(arg1, autoAdvanceMuteVideosSetting)) {
      item.muted = true;
    }
  });
}
/* HG9uy2p */
function helper348(arg1) {
  if (helper340(arg1)) {
    return true;
  }
  if (helper342(arg1)) {
    return true;
  }
  if (helper344(arg1)) {
    return true;
  }
  if (helper345(arg1)) {
    return true;
  }
  if (helper346(arg1)) {
    return true;
  }
  helper347(arg1);
  return false;
}
/* fxKbOjw */
function helper349(arg1) {
  if (document.location.href.includes("coursemap")) {
    helper331(arg1);
  } else {
    if (document.location.href.includes("core.learn")) {
      helper339(arg1);
    } else {
      if (document.location.href.includes("ex.edgenuity")) {
        helper348(arg1);
      }
    }
  }
}
/* CDVuN9j */
function helper350(arg1, arg2) {
  const PracticeQuestionBodyElement = arg2.querySelector(".Practice_Question_Body");
  if (PracticeQuestionBodyElement) {
    return arg1.textContent?.trim() || "";
  }
  if (arg2.parentElement?.tagName === "P") {
    return arg2.parentElement.textContent?.trim() || "";
  }
  return "";
}
/* KG9N_Rm */
function helper351(arg1, arg2) {
  const value2 = arg2.contentDocument?.querySelector("[fstack]");
  if (!value2) {
    return arg1;
  }
  const value3 = value2.cloneNode(true),
    elements = value3.querySelectorAll("input");
  elements.forEach((item) => {
    const value4 = document.createTextNode("___");
    item.parentNode?.replaceChild(value4, item);
  });
  return (value3.textContent || "").trim();
}
/* X6oQus */
function helper352(arg1, arg2, arg3, arg4, arg5) {
  const filtered = Array.from(arg1.options)
    .filter((item) => {
      return item.value && item.textContent?.trim();
    })
    .map((item) => {
      return {
        id: item.getAttribute("id") || item.getAttribute("name") || item.value,
        text: item.textContent?.trim() || "",
      };
    })
    .filter((item) => {
      return !arg5.has(item.id);
    });
  return {
    context: arg4,
    type: "select",
    text: arg3,
    id: arg2,
    answers: filtered,
  };
}
/* kKeUo9p */
function helper353(arg1, arg2, arg3, arg4, arg5) {
  const filtered = Array.from(arg1.querySelectorAll(".answer-choice-label"))
    .map((item) => {
      const value2 = item.getAttribute("for") || "",
        value3 =
          item.textContent?.trim() ||
          Array.from(item.querySelectorAll("img"))
            .map((item2) => {
              return item2.alt;
            })
            .join(" ");
      return {
        id: value2,
        text: value3,
      };
    })
    .filter((item) => {
      return !arg5.has(item.id);
    });
  return {
    context: arg4,
    type: "radio",
    text: arg3,
    id: arg2,
    answers: filtered,
  };
}
/* HtyZWe */
function helper354(arg1, arg2, arg3, arg4) {
  const value2 = Array.from(arg1.querySelectorAll(".answer-choice-label")).map((item) => {
    const value3 = item.getAttribute("for") || "",
      value4 =
        item.textContent?.trim() ||
        Array.from(item.querySelectorAll("img"))
          .map((item2) => {
            return item2.alt;
          })
          .join(" ");
    return {
      id: value3,
      text: value4,
    };
  });
  return {
    context: arg4,
    type: "checkbox",
    text: arg3,
    id: arg2,
    answers: value2,
  };
}
/* O3thfO */
function helper355(arg1, arg2, arg3, arg4, arg5) {
  const value2 = helper351(arg3, arg5),
    value3 = arg1.getAttribute("onkeydown")?.includes("ensureNumeric");
  return {
    context: arg4,
    type: value3 ? "num" : "text",
    text: value2,
    id: arg2,
    answers: [],
  };
}
/* X1lUxG → Fw9kFZ */
async function locateQuestion(arg1, arg2, arg3) {
  if (!arg1 || arg1.questionId == null) return false;
  const answerIds = Array.isArray(arg1.answerIds) ? arg1.answerIds : [];
  const element2 = arg2.querySelector('[qid="' + arg1.questionId + '"]');
  if (!element2) {
    console.warn("Question not found: " + arg1.questionId);
    return false;
  }
  switch (arg1.type) {
    case "radio": {
      if (!answerIds.length) return false;
      return selectAnswerInput(arg2.getElementById(answerIds[0]));
    }
    case "select": {
      if (!answerIds.length) return false;
      const element3 = arg2.getElementById(arg1.answerIds[0]);
      if (!element3) {
        console.warn("Option not found: " + arg1.answerIds[0]);
        return false;
      }
      const value2 = element3.closest?.("select") ?? element3.parentElement;
      if (!value2) {
        console.warn("Select element not found for option: " + arg1.answerIds[0]);
        return false;
      }
      return setAnswerFieldValue(value2, element3.value);
    }
    case "text":
    case "num": {
      const element3 = arg2.querySelector('input[id*="' + arg1.questionId + '"]');
      if (!element3) {
        console.warn("Textbox not found: " + arg1.questionId);
        return false;
      }
      if (arg1?.answerIds?.length > 0) {
        const value2 = String(arg1.answerIds[0]).split('"')[1];
        if (value2 == null) {
          console.warn("Answer text not found in: " + arg1.answerIds[0]);
          return false;
        }
        return setAnswerFieldValue(element3, value2);
      }
      return setAnswerFieldValue(element3, arg1.value);
    }
    case "checkbox": {
      if (!answerIds.length) return false;
      let flag = true;
      answerIds.forEach((item) => {
        const element3 = arg2.getElementById(item);
        if (!selectAnswerInput(element3)) flag = false;
      });
      return flag;
    }
    default: {
      if (!answerIds.length) return false;
      let flag = true;
      answerIds.forEach((item) => {
        const element3 = arg2.getElementById(item);
        if (element3?.tagName === "INPUT") {
          const applied = element3.type === "radio" || element3.type === "checkbox"
            ? selectAnswerInput(element3)
            : setAnswerFieldValue(element3, item);
          if (!applied) flag = false;
        } else {
          if (element3?.tagName === "SELECT") {
            const value2 = item.split("_")[1] || item;
            if (!setAnswerFieldValue(element3, value2)) flag = false;
          } else {
            console.warn("Element not found: " + item);
            flag = false;
          }
        }
      });
      return flag;
    }
  }
  arg3.Frame.check();
}
/* zZzwCsq → CE6WVnE */
async function helper356(arg1, arg2) {
  let value2 = arg1.API.Frame.StackProgress.some((item) => {
    return !item.Complete;
  });
  while (value2) {
    await helper205(100);
    value2 = arg1.API.Frame.StackProgress.some((item) => {
      return !item.Complete;
    });
    arg2.Frame.check();
    await helper205(100);
  }
}
/* fm4rRgL */
function helper357(arg1, arg2, arg3) {
  const value2 = arg1.contentDocument?.querySelector(".done-start");
  if (value2) {
    value2.click();
  }
  if (helper201(arg2, "autoAdvanceFeature")) {
    scheduleAdvance(
      arg2,
      () => {
        arg3.FrameChain.nextFrame();
      },
      "assignment",
    );
  }
}
/* jyfxvU */
function helper358(arg1) {
  const items2 = Array.from(arg1.contentDocument?.querySelectorAll("[fstack]") || []),
    filtered = items2.filter((item) => {
      return !helper204(item);
    });
  if (filtered.length > 0) {
    filtered.forEach((item) => {
      item.style.display = "";
    });
  }
  return filtered;
}
/* u1pvK6 → vrnfgzw */
async function helper359(arg1, arg2, arg3, arg4 = true) {
  const contentDocument2 = arg2.contentDocument;
  if (!contentDocument2) {
    return;
  }
  const contentElement = contentDocument2.querySelector(".content");
  if (!contentElement) {
    return;
  }
  const element2 = contentDocument2.querySelector('iframe[src*="interactiveFrame"]'),
    value2 = element2
      ? {
          text: "",
          imageLinks: [],
        }
      : helper260(contentElement),
    items2 = [],
    value3 = SharedState.getInstance().get("ignoredAnswerIds") || new Set(),
    options2 = {
      learningKey: arg3.E2020.learningObjectKey,
      frameIndex: arg3.FrameChain.currentFrame - 1,
      version: arg3.E2020.version,
    },
    elements = contentDocument2.querySelectorAll("select");
  elements.forEach((item) => {
    const container = item.closest("[qid]");
    if (!container) {
      return;
    }
    const attribute = container.getAttribute("qid");
    if (!attribute) {
      return;
    }
    const value5 = helper350(contentElement, container),
      value6 = helper352(item, attribute, value5, value2, value3);
    items2.push({
      ...value6,
      ...options2,
    });
  });
  const uniqueValues = new Set(),
    elements2 = contentDocument2.querySelectorAll("input[type=radio]");
  elements2.forEach((item) => {
    const container = item.closest("[qid]");
    if (!container) {
      return;
    }
    const attribute = container.getAttribute("qid");
    if (!attribute || uniqueValues.has(attribute)) {
      return;
    }
    uniqueValues.add(attribute);
    const value5 = helper350(contentElement, container),
      value6 = helper353(container, attribute, value5, value2, value3);
    items2.push({
      ...value6,
      ...options2,
    });
  });
  const uniqueValues2 = new Set(),
    elements3 = contentDocument2.querySelectorAll("input[type=checkbox]");
  elements3.forEach((item) => {
    const container = item.closest("[qid]");
    if (!container) {
      return;
    }
    const attribute = container.getAttribute("qid");
    if (!attribute || uniqueValues2.has(attribute)) {
      return;
    }
    uniqueValues2.add(attribute);
    const value5 = helper350(contentElement, container),
      value6 = helper354(container, attribute, value5, value2);
    items2.push({
      ...value6,
      ...options2,
    });
  });
  const elements4 = contentDocument2.querySelectorAll("input[type=text]");
  elements4.forEach((item) => {
    const container = item.closest("[qid]");
    if (!container) {
      return;
    }
    const attribute = container.getAttribute("qid");
    if (!attribute) {
      return;
    }
    const value5 = helper350(contentElement, container),
      value6 = helper355(item, attribute, value5, value2, arg2);
    items2.push({
      ...value6,
      ...options2,
    });
  });
  const value4 = !!contentDocument2.querySelector('textarea[name^="AssessCtrl"]');
  if (items2.length === 0 && !value4) {
    if (arg4) {
      helper357(arg2, arg1, arg3);
    }
    return;
  }
  await handleQuestions(arg1, arg2, items2, arg3, arg4);
}
/* MEZaba → ysAQfq */
async function collectQuestions(arg1, arg2, arg3, arg4 = true) {
  const contentDocument2 = arg2.contentDocument;
  if (!contentDocument2) {
    return;
  }
  const items2 = [],
    value2 = SharedState.getInstance().get("ignoredAnswerIds") || new Set(),
    options2 = {
      text: "",
      imageLinks: [],
    },
    items3 = Array.from(contentDocument2.querySelectorAll("[qid]")),
    filtered = items3.filter((item) => {
      return helper204(item);
    });
  if (filtered.length === 0) {
    if (arg4) {
      arg3.Frame.check();
      if (helper201(arg1, "autoAdvanceFeature")) {
        scheduleAdvance(
          arg1,
          () => {
            arg3.FrameChain.nextFrame();
          },
          "assignment",
        );
      }
    }
    return;
  }
  filtered.forEach((item, index2) => {
    const attribute = item.getAttribute("qid");
    if (!attribute) {
      return;
    }
    const PracticeQuestionBodyElement = item.querySelector(".Practice_Question_Body");
    let value4 = PracticeQuestionBodyElement?.textContent?.trim() || "";
    if (!value4 && item.parentElement?.tagName === "P") {
      value4 = item.parentElement.textContent?.trim() || "";
    }
    const selectElement = item.querySelector("select"),
      element2 = item.querySelector("input[type=radio]"),
      element3 = item.querySelector("input[type=text]"),
      element4 = item.querySelector("input[type=checkbox]"),
      options3 = {
        learningKey: arg3.E2020.learningObjectKey,
        frameIndex: arg3.FrameChain.currentFrame - 1,
        version: arg3.E2020.version,
      };
    if (selectElement) {
      const value5 = helper352(selectElement, attribute, value4, options2, value2),
        options4 = {
          ...options3,
          ...value5,
        };
      items2.push(options4);
    } else {
      if (element2) {
        const value5 = helper353(item, attribute, value4, options2, value2),
          options4 = {
            ...options3,
            ...value5,
          };
        items2.push(options4);
      } else {
        if (element3) {
          const value5 = helper355(element3, attribute, value4, options2, arg2),
            options4 = {
              ...options3,
              ...value5,
            };
          items2.push(options4);
        } else {
          if (element4) {
            const HJAREO = helper354(item, attribute, value4, options2),
              options4 = {
                ...options3,
                ...HJAREO,
              };
            items2.push(options4);
          }
        }
      }
    }
  });
  const value3 = !!contentDocument2.querySelector('textarea[name^="AssessCtrl"]');
  if (items2.length === 0 && !value3) {
    if (arg4) {
      arg3.Frame.check();
      if (helper201(arg1, "autoAdvanceFeature")) {
        scheduleAdvance(
          arg1,
          () => {
            arg3.FrameChain.nextFrame();
          },
          "assignment",
        );
      }
    }
    return;
  }
  await handleQuestions(arg1, arg2, items2, arg3, arg4);
}
/* cul7yk → ovfBnGd */
async function handleQuestions(arg1, arg2, arg3, arg4, arg5 = true) {
  const value2 = setTimeout(() => {
    showToast("\u23F3 Looking up answers...");
  }, 6500);
  try {
    const value3 = arg1.GM_getValue(autoAssignmentGuessUnknownSetting, "disabled");
    let value4 = await requestJson(arg1, "/api/answers", {
      questions: arg3,
      useAi: value3 === "ai",
    }).catch((arg12) => {
      const value5 = arg12?.responseHeaders?.["X-Error-ID"];
      discordEvent("error_occurred", {
        detail: "Assignment answers API failed. ID: " + value5,
      });
      showModal("Internal Server Error", formatRequestError(arg12));
      throw arg12;
    });
    clearTimeout(value2);
    helper223();
    if (!value4 || value4.error || !Array.isArray(value4.answers)) {
      throw new Error(value4?.message || "Invalid assignment answer response");
    }
    const contentDocument2 = arg2.contentDocument;
    if (!contentDocument2) {
      console.warn("" + config.BRAND_NAME + ": Content document not found.");
      return;
    }
    const element2 = contentDocument2.querySelector('textarea[name^="AssessCtrl"]');
    if (element2) {
      const container = element2.closest("[qid]");
      if (container) {
        const explanationElement = contentDocument2.querySelector(".explanation"),
          readingElement = contentDocument2.querySelector(".reading"),
          value5 = container.textContent?.trim() || "",
          value6 = explanationElement?.textContent?.trim() || readingElement?.textContent?.trim();
        let value7 = value6 ? value6.split("Sample response: ").pop() : "";
        value7 = value7.split("Sample Response: ").pop() || value7;
        if (!value7 && value5 && arg1.GM_getValue(autoWriteAiMethodSetting, "aionly") !== "disabled") {
          const value8 = await requestJson(arg1, "/api/write", {
            question: value5,
            method: arg1.GM_getValue(autoWriteAiMethodSetting, "aionly"),
          }).catch(() => {});
          if (value8?.text) {
            value7 = value8.text;
          }
        }
        element2.readOnly = false;
        element2.value = value7;
        const items2 = Array.from(
          contentDocument2.querySelectorAll(".answer-choice-button[type=checkbox]"),
        );
        if (items2.length > 0) {
          items2.forEach((item) => {
            item.checked = true;
          });
        }
      }
    }
    let unappliedAnswers = 0;
    for (const item of value4.answers) {
      if (!(await locateQuestion(item, contentDocument2, arg4))) unappliedAnswers++;
    }
    if (unappliedAnswers > 0) {
      showModal("Answer Could Not Be Applied", "Some returned answers could not be applied. Complete these questions manually before continuing.");
      return;
    }
    const HJAREO = helper358(arg2);
    if (HJAREO.length > 0) {
      HJAREO.forEach((item, index2) => {
        setTimeout(() => {
          arg4.Frame.check();
        }, index2 * 500);
      });
    }
    const contentWindow2 = arg2.contentWindow;
    if (contentWindow2) {
      await helper356(contentWindow2, arg4);
      if (arg5 && helper201(arg1, "autoAdvanceFeature")) {
        setTimeout(() => {
          scheduleAdvance(
            arg1,
            () => {
              arg4.FrameChain.nextFrame();
            },
            "assignment",
          );
        }, 250);
      }
    }
  } catch (error2) {
    clearTimeout(value2);
    console.error("Error fetching/applying answers:", error2);
    if (error2 instanceof Error) {
      if (!error2.message.includes("within")) {
        discordEvent("error_occurred", {
          detail: "Assignment answer fetch failed.",
        });
        showModal("Internal Server Error", "Error getting answer for question. Please try again.");
      }
    }
  }
}
/* n2li_B → w6eVDN */
async function matchColumns(arg1, arg2, arg3, arg4 = true) {
  if (!arg2.contentDocument) {
    return;
  }
  helper358(arg2);
  const leftColumnElement = arg2.contentDocument.querySelector(".left-column"),
    rightColumnElement = arg2.contentDocument.querySelector(".right-column");
  leftColumnElement || rightColumnElement
    ? await helper359(arg1, arg2, arg3, arg4)
    : await collectQuestions(arg1, arg2, arg3, arg4);
}
/* xxbEODR → UEXHQVn */
async function handleAssignment(arg1, arg2) {
  const value2 = document.getElementById("activity-title")?.textContent;
  if (!value2?.includes("Assignment")) {
    return;
  }
  const value3 = helper261();
  if (!value3) {
    setTimeout(() => {
      return handleAssignment(arg1, arg2);
    }, 200);
    return;
  }
  if (!arg2.contentDocument) {
    setTimeout(() => {
      return handleAssignment(arg1, arg2);
    }, 200);
    return;
  }
  await matchColumns(arg1, arg2, value3);
}
/* OwP4W5b */
function helper360(arg1) {
  const stageFrameElement = document.querySelector("#stageFrame");
  if (!stageFrameElement) {
    setTimeout(() => {
      return helper360(arg1);
    }, 200);
    return;
  }
  const value2 = stageFrameElement.contentDocument?.getElementById("iFramePreview");
  if (!value2) {
    setTimeout(() => {
      return helper360(arg1);
    }, 200);
    return;
  }
  value2.contentDocument?.readyState === "complete"
    ? handleAssignment(arg1, value2)
    : setTimeout(() => {
        return helper360(arg1);
      }, 200);
}
const state361 = helper203((arg1) => {
  helper360(arg1);
}, 1200);
/* WJI1i0 */
function helper362(arg1) {
  new Promise((resolve2) => {
    const handler = () => {
      const stageFrameElement = document.querySelector("#stageFrame");
      if (!stageFrameElement) {
        return setTimeout(handler, 200);
      }
      const value2 = stageFrameElement.contentDocument?.getElementById("iFramePreview");
      if (!value2) {
        return setTimeout(handler, 200);
      }
      resolve2({
        stageFrame: stageFrameElement,
        iFramePreview: value2,
      });
    };
    handler();
  }).then(({ stageFrame: arg12, iFramePreview: arg2 }) => {
    const handler = (arg13) => {
      arg13.addEventListener("load", () => {
        return state361(arg1);
      });
    };
    handler(arg2);
    arg12.addEventListener("load", () => {
      const value2 = arg12.contentDocument?.getElementById("iFramePreview");
      if (value2 && value2 !== arg2) {
        arg2.removeEventListener("load", () => {
          return state361(arg1);
        });
        arg2 = value2;
        handler(arg2);
        state361(arg1);
      }
    });
    if (helper201(arg1, "autoAssignmentFeature")) {
      state361(arg1);
    }
    if (helper201(arg1, "autoAdvanceFeature")) {
      try {
        const value2 = helper261();
        value2.FrameChain.nextFrame();
      } catch {}
    }
  });
}
// Cache answer lookups by the current assessment question set, including empty results.
async function fetchClassicAssessmentAnswerIds(context, questionIds) {
  const ids = [...new Set(questionIds.filter(id => id != null && String(id) !== "").map(String))];
  const key = JSON.stringify([...ids].sort());
  const state = SharedState.getInstance();
  let cache = state.get("classicAssessmentAnswerCache");
  if (!cache || cache.key !== key) {
    cache = { key, answerIds: [], loaded: false, pending: null };
    state.set("classicAssessmentAnswerCache", cache);
    state.set("answerIds", cache.answerIds);
  }
  if (cache.loaded) return cache.answerIds;
  if (cache.pending) return cache.pending;
  if (!ids.length) {
    cache.loaded = true;
    return cache.answerIds;
  }
  cache.pending = (async () => {
    let response;
    try { response = await requestJson(context, "/api/answers/quicker", { questionIds: ids }); }
    catch (error) {
      if (context.customBackend && error.status === 501 && error.code === "feature_unavailable") {
        cache.loaded = true;
        return cache.answerIds;
      }
      throw error;
    }
    if (!response || response.error || !Array.isArray(response.answerIds)) {
      throw new Error(response?.message || "Invalid stored-answer response");
    }
    cache.answerIds.push(...new Set(response.answerIds.filter(id => typeof id === "string" && id.length > 0)));
    cache.loaded = true;
    return cache.answerIds;
  })();
  try { return await cache.pending; }
  finally { cache.pending = null; }
}
/* laDewZ6 */
function helper363(arg1) {
  const value2 = arg1.indexOf(": ");
  return value2 !== -1
    ? {
        id: arg1.slice(0, value2),
        text: arg1.slice(value2 + 2),
      }
    : {
        id: arg1,
        text: null,
      };
}
/* G3F_uj */
function helper364(arg1) {
  new Promise((resolve2) => {
    const handler = () => {
      const stageFrameElement = document.querySelector("#stageFrame");
      if (!stageFrameElement) {
        return setTimeout(handler, 200);
      }
      const value2 = stageFrameElement.contentDocument?.querySelector(".question-container");
      value2 && value2.offsetParent !== null
        ? resolve2({
            questionContainer: value2,
            iframe: stageFrameElement,
          })
        : setTimeout(handler, 200);
    };
    handler();
  }).then(async ({ questionContainer: arg12, iframe: arg2 }) => {
    const value2 = arg1.GM_getValue(autoAssessmentMinGradeRangeSetting, state254),
      value3 = arg1.GM_getValue(autoAssessmentMaxGradeRangeSetting, state254),
      value4 = parseInt(value2.replace("%", ""), 10),
      value5 = parseInt(value3.replace("%", ""), 10),
      value6 = helper209(value4, value5),
      length2 = arg12.children.length;
    let value7 = Math.ceil((value6 / 100) * length2);
    if (value7 > length2) {
      value7 = length2;
    }
    if (value7 < 1) {
      value7 = 1;
    }
    let value8 = null;
    arg2.contentWindow?.addEventListener("message", async (arg13) => {
      try {
        const parsed = JSON.parse(arg13?.data);
        if (!parsed?.responseText) {
          return;
        }
        const parsed2 = JSON.parse(parsed.responseText);
        if (!parsed2?.data?.apiActivity?.questionsApiActivity?.questions) {
          return;
        }
        value8 = parsed2;
        await getLearnosityAnswers(arg1, arg12, value7, value8);
      } catch {}
    });
    const value9 = window.learnosityInit?.request || arg2.contentWindow.learnosityInit?.request;
    if (value9) {
      value8 = true;
      const value11 = window.learnosityInit?.security || arg2.contentWindow.learnosityInit?.security,
        value12 = new URLSearchParams();
      value12.append("security", JSON.stringify(value11));
      value12.append("request", JSON.stringify(value9));
      const value13 = await fetch(
        "https://items.learnosity.com/v2025.2.LTS/activity?&a=get&c=" +
          value11.consumer_key +
          "&s=" +
          value11.signature,
        {
          credentials: "omit",
          headers: {
            Accept: "*/*",
            "Accept-Language": "en-US,en;q=0.5",
            "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
            "Sec-Fetch-Dest": "empty",
            "Sec-Fetch-Mode": "cors",
            "Sec-Fetch-Site": "same-origin",
            "Cache-Control": "no-cache",
          },
          referrer: "https://items.learnosity.com/v2025.2.LTS/xdomain",
          body: value12.toString(),
          method: "POST",
          mode: "cors",
        },
      );
      value8 = await value13.json();
      await getLearnosityAnswers(arg1, arg12, value7, value8);
      return;
    }
    const observer = new MutationObserver((arg13) => {
        arg13.forEach((item) => {
          if (item.type === "attributes" && item.attributeName === "style") {
            if (helper201(arg1, "autoAssessmentFeature")) {
              value10();
            }
          }
        });
      }),
      value10 = helper203(async () => {
        if (value9 || value8) {
          return;
        }
        const value11 = Array.from(arg12.children).find((item) => {
            return (
              item.classList.contains("Assessment_Main_Body_Content_Question") &&
              item.style.display !== "none"
            );
          }),
          value12 = value11 ? Array.from(arg12.children).indexOf(value11) : -1;
        if (value12 !== -1 && value7 <= value12) {
          if (helper201(arg1, "autoSubmitFeature")) {
            const submitElement = globalThis.frames[0].document.getElementById("submit");
            scheduleSubmit(
              arg1,
              helper253(arg12.children.length),
              () => {
                submitElement.click();
                const element2 = globalThis.frames[0].document.querySelector(
                  "#submitConfirmMessage .buttons .submit",
                );
                return element2.click();
              },
              submitElement,
            );
          }
          return;
        }
        if (value11) {
          const element2 = value11.querySelector(
            ".Assessment_Main_Body_Content_Question .Question_Contents",
          );
          if (!element2 || element2.children.length < 1) {
            setTimeout(() => {
              value10();
            }, 500);
            return;
          }
          const textareaElement = value11.querySelector("textarea");
          if (textareaElement) {
            const value16 = Array.from(value11.querySelectorAll(".Practice_Question_Body"))
              .filter((item, index2, items5) => {
                return index2 !== items5.length - 1;
              })
              .map((item) => {
                return item.innerText;
              })
              .join("");
            if (helper201(arg1, "autoWriteFeature")) {
              showToast("\u2B50 Generating text for you...", -1);
              const value18 = await requestJson(arg1, "/api/write", {
                question: value16,
                method: arg1.GM_getValue(autoWriteAiMethodSetting, "aionly"),
              }).catch(() => {});
              textareaElement.value = value18?.text || value16;
              helper223();
            } else {
              textareaElement.value = value16;
            }
            const value17 = value11 === arg12.lastElementChild;
            if (helper201(arg1, "autoAdvanceFeature") && !value17) {
              const nextQuestionElement = globalThis.frames[0].document.getElementById("nextQuestion");
              if (nextQuestionElement && helper204(nextQuestionElement)) {
                return scheduleAdvance(arg1, () => {
                  return nextQuestionElement.click();
                });
              }
            } else {
              if (helper201(arg1, "autoSubmitFeature")) {
                const submitElement = globalThis.frames[0].document.getElementById("submit");
                if (submitElement && helper204(submitElement)) {
                  scheduleSubmit(
                    arg1,
                    helper253(arg12.children.length),
                    () => {
                      submitElement.click();
                      const element3 = globalThis.frames[0].document.querySelector(
                        "#submitConfirmMessage .buttons .submit",
                      );
                      return element3.click();
                    },
                    submitElement,
                  );
                }
              }
            }
            return;
          }
          const items2 = [],
            items3 = [],
            items4 = [],
            HJAREO = Array.from(value11.querySelectorAll(".question-key")),
            filtered = HJAREO.map((item) => {
              return item.value;
            }).filter(Boolean),
            value13 = filtered[0];
          const questionIds = Array.from(arg12.querySelectorAll(".question-key")).map(item => item.value);
          const value14 = await fetchClassicAssessmentAnswerIds(arg1, questionIds).catch(error => {
            const errorId = error?.responseHeaders?.["X-Error-ID"];
            showModal("Internal Server Error", errorId
              ? "Error getting stored answers. Error ID: " + errorId
              : "Could not retrieve stored answers. Please try again.");
            throw error;
          });
          const filtered2 = value14.filter((item) => {
            return filtered.some((item2) => {
              return item.includes(item2);
            });
          });
          let flag = false;
          filtered2.forEach((item) => {
            const { id: yukjjsI, text: OpJYiKw } = helper363(item),
              element3 = value11.querySelector("input#" + globalThis.CSS.escape(yukjjsI));
            if (element3) {
              flag = selectAnswerInput(element3) || flag;
            } else {
              const selectElement = value11.querySelector("select");
              if (selectElement) {
                const pattern = new RegExp("_[0-9]_[A-Za-z]$", "");
                if (pattern.test(yukjjsI)) {
                  const parts = yukjjsI.split("_");
                  parts.shift();
                  selectElement.value = parts.join("_");
                } else {
                  selectElement.value = yukjjsI.split("_").pop() ?? "";
                }
                flag = true;
              } else {
                const element4 = value11.querySelector("input[type=text]");
                if (element4) {
                  element4.value = OpJYiKw ?? yukjjsI.split('"')[1] ?? yukjjsI;
                  flag = true;
                }
              }
            }
          });
          if (!flag) {
            filtered2.forEach((...item) => {
              item.length = 1;
              const { id: yukjjsI, text: OpJYiKw } = helper363(item[0]);
              item[-75] = yukjjsI.split("_");
              item[-75][1] = (parseInt(item[-75][1], 10) - 1).toString();
              const value19 = item[-75].join("_"),
                element3 = value11.querySelector("input#" + globalThis.CSS.escape(value19));
              if (element3) {
                flag = selectAnswerInput(element3) || flag;
              } else {
                const selectElement = value11.querySelector("select");
                if (selectElement) {
                  selectElement.value = value19.split("_").pop() ?? "";
                  flag = true;
                } else {
                  const element4 = value11.querySelector("input[type=text]");
                  if (element4) {
                    element4.value = OpJYiKw ?? yukjjsI.split('"')[1] ?? yukjjsI;
                    flag = true;
                  }
                }
              }
            });
            // A stored answer may have matched after adjusting the question index.
            if (!flag) {
              if (
                !flag &&
                arg1.GM_getValue(autoAssessmentGuessUnknownSetting, "disabled") === "disabled"
              ) {
                console.warn("" + config.BRAND_NAME + ": No answers found for question:", value13);
                discordEvent("error_occurred", {
                  detail: "No answers found for this question.",
                });
                showModal(
                  "Error Fetching Answer",
                  "No answers found for this question. Try enabling AI guessing for unknown questions in the settings.",
                );
                return;
              }
              const items5 = Array.from(value11.querySelectorAll(".Practice_Question_Body"));
              items5.forEach((item) => {
                // The same block may contain both the prompt and its choices.
                if (item.innerText?.trim()) items2.push(item.innerText);
                const items6 = Array.from(item.querySelectorAll(".answer-choice")),
                  selectElement = item.querySelector("select");
                if (items6.length > 0) {
                  items6.forEach((item2) => {
                    const inputElement = item2.querySelector("input"),
                      labelElement = item2.querySelector("label"),
                      items7 = Array.from(item2.querySelectorAll("img"));
                    items4.push({
                      id: inputElement.getAttribute("id") || "",
                      type: inputElement.getAttribute("type") || "",
                      text: item2.innerText,
                      label: labelElement ? labelElement.innerText : "",
                      images: items7.map((item3) => {
                        return {
                          src: item3.src,
                          alt: item3.alt,
                        };
                      }),
                    });
                  });
                } else {
                  if (selectElement) {
                    const value19 = Array.from(selectElement.options)
                      .filter((item2) => {
                        return item2.value && item2.textContent.trim() !== "";
                      })
                      .map((item2) => {
                        return {
                          id: item2.getAttribute("id") || item2.getAttribute("name") || "",
                          text: item2.textContent.trim(),
                        };
                      });
                    value19.forEach((item2) => {
                      items4.push({
                        id: item2.id,
                        type: "select",
                        text: item2.text,
                      });
                    });
                  } else {
                    const items7 = Array.from(item.querySelectorAll("img"));
                    items7.forEach((item2) => {
                      items3.push({
                        src: item2.src,
                        alt: item2.alt,
                      });
                    });
                  }
                }
              });
              const value16 = setTimeout(() => {
                  showToast("\u23F3 No answer found, fetching from AI...");
                }, 6500),
                value17 = await requestJson(arg1, "/api/answers/quick", {
                  question: {
                    id: value13,
                    context: {
                      text: items2,
                      images: items3,
                    },
                    answers: items4,
                  },
                }).catch((arg13) => {
                  const value19 = arg13?.responseHeaders?.["X-Error-ID"];
                  showModal(
                    "Internal Server Error",
                    formatRequestError(arg13),
                  );
                  throw arg13;
                });
              clearTimeout(value16);
              helper223();
              const value18 = value17.answerIds;
              if ((!value18 || value18.length === 0) && !value8) {
                console.warn("" + config.BRAND_NAME + ": No answers found for question:", value13);
                discordEvent("error_occurred", {
                  detail: "No answers found for this question.",
                });
                showModal("Error Fetching Answer", "No answers found for this question with AI.");
                return;
              }
              value14.push(...value18);
              value18.forEach((item) => {
                const { id: yukjjsI, text: OpJYiKw } = helper363(item),
                  element3 = value11.querySelector("input#" + globalThis.CSS.escape(yukjjsI));
                if (element3) {
                  flag = selectAnswerInput(element3) || flag;
                } else {
                  const selectElement = value11.querySelector("select");
                  if (selectElement) {
                    const pattern = new RegExp("_[0-9]_[A-Za-z]$", "");
                    if (pattern.test(yukjjsI)) {
                      const parts = yukjjsI.split("_");
                      parts.shift();
                      selectElement.value = parts.join("_");
                    } else {
                      selectElement.value = yukjjsI.split("_").pop() ?? "";
                    }
                    flag = true;
                  } else {
                    const element4 = value11.querySelector("input[type=text]");
                    if (element4) {
                      element4.value = OpJYiKw ?? yukjjsI.split('"')[1] ?? yukjjsI;
                      flag = true;
                    }
                  }
                }
              });
              if (!flag) {
                try {
                  value18.forEach((item) => {
                    const { id: yukjjsI, text: OpJYiKw } = helper363(item);
                    let parts = yukjjsI.split("_");
                    parts[1] = (parseInt(parts[1], 10) - 1).toString();
                    const value19 = parts.join("_"),
                      element3 = value11.querySelector("input#" + globalThis.CSS.escape(value19));
                    if (element3) {
                      flag = selectAnswerInput(element3) || flag;
                    } else {
                      const selectElement = value11.querySelector("select");
                      if (selectElement) {
                        selectElement.value = value19.split("_").pop() ?? "";
                        flag = true;
                      } else {
                        const element4 = value11.querySelector("input[type=text]");
                        if (element4) {
                          element4.value = OpJYiKw ?? yukjjsI.split('"')[1] ?? yukjjsI;
                          flag = true;
                        }
                      }
                    }
                  });
                } catch {}
                if (!flag && !value8) {
                  console.warn("" + config.BRAND_NAME + ": No answers found for question:", value13);
                  discordEvent("error_occurred", {
                    detail: "No answers found for this question.",
                  });
                  showModal("Error Fetching Answer", "No answers found for this question.");
                }
                return;
              }
            }
          }
          const value15 = value11 === arg12.lastElementChild;
          if (helper201(arg1, "autoAdvanceFeature") && !value15) {
            const nextQuestionElement = globalThis.frames[0].document.getElementById("nextQuestion");
            if (nextQuestionElement && helper204(nextQuestionElement)) {
              return scheduleAdvance(arg1, () => {
                return nextQuestionElement.click();
              });
            }
          } else {
            if (helper201(arg1, "autoSubmitFeature")) {
              const submitElement = globalThis.frames[0].document.getElementById("submit");
              if (submitElement && helper204(submitElement)) {
                scheduleSubmit(
                  arg1,
                  helper253(arg12.children.length),
                  () => {
                    submitElement.click();
                    const element3 = globalThis.frames[0].document.querySelector(
                      "#submitConfirmMessage .buttons .submit",
                    );
                    return element3.click();
                  },
                  submitElement,
                );
              }
            }
          }
        } else {
          setTimeout(() => {
            value10();
          }, 500);
        }
      }, 200);
    if (helper201(arg1, "autoAssessmentFeature")) {
      value10();
    }
    Array.from(arg12.children).forEach((item) => {
      observer.observe(item, {
        attributes: true,
        attributeFilter: ["style"],
      });
    });
  });
}
/* nEllYK7 → jcRP91m */
async function getLearnosityAnswers(arg1, arg2, arg3, arg4) {
  const value2 = await requestJson(arg1, "/api/answers/learnosity", {
    activityRes: arg4,
  }).catch((arg12) => {
    const value4 = arg12?.responseHeaders?.["X-Error-ID"];
    showModal("Internal Server Error", formatRequestError(arg12));
    throw arg12;
  });
  if (value2.unresolved?.length) { showModal("Missing Activity Answers", "The activity response did not include accepted answers for every question. Please complete the remaining questions manually."); return; }
  showToast("Reading activity answers...", -1);
  const value3 = value2.answers;
  for (let index2 = 0; index2 < value3.length; index2++) {
    await helper239(100);
    const value4 = value3[value3.length - 1 - index2];
    if (!value4) {
      continue;
    }
    if (index2 >= arg3) {
      continue;
    }
    const element2 = arg1.customBackend
      ? await findLearnosityContainer(globalThis.frames[0].document,value4)
      : globalThis.frames[0].document.querySelector('[data-reference="' + globalThis.CSS.escape(value4.questionId) + '"]');
    if (arg1.customBackend) {
      const applied = await applyLearnosityAnswer(element2, value4, {orderList:helper250});
      if (!applied.applied) { showModal("Answer Not Applied", "This question needs manual input: " + value4.type); return; }
      continue;
    }
    switch (value4.type) {
      case "mcq":
        if (!value4.answerValues) {
          break;
        }
        const elements = element2.querySelectorAll("input");
        for (const item of Array.from(elements)) item.checked = false;
        for (const item of value4.answerValues) {
          const element6 = await waitForElement('input[value="' + item + '"]', 5000, element2);
          try {
            await clickWithRetry(element6);
          } catch (error2) {
            console.error("" + config.BRAND_NAME + ": Error clicking input:", error2);
          }
        }
        break;
      case "clozedropdown":
        for (let index3 = 0; index3 < value4.answerValues.length; index3++) {
          const value6 = value4.answerValues[index3],
            element6 = await waitForElement('select[data-inputid="' + index3 + '"]', 5000, element2);
          if (element6) {
            element6.value = value6;
            const value7 = new Event("change", {
              bubbles: true,
              cancelable: true,
            });
            element6.dispatchEvent(value7);
          }
        }
        break;
      case "longtextV2":
        const element3 = await waitForElement(".lrn_texteditor_editable", 5000, element2);
        if (element3) {
          let value6 = value4.answerValues[0];
          if (arg1.GM_getValue(autoAssessmentGuessUnknownSetting, "disabled") === "ai") {
            const HJAREO = await requestJson(arg1, "/api/write", {
              question: element2.innerText,
              method: arg1.GM_getValue(autoWriteAiMethodSetting, "aionly"),
            }).catch(() => {});
            if (HJAREO?.text) {
              value6 = HJAREO.text;
            }
          }
          element3.innerHTML = "";
          const pElement = document.createElement("p");
          pElement.textContent = value6;
          element3.appendChild(pElement);
          element3.focus();
          const keyEvent = new KeyboardEvent("keydown", {
            key: " ",
            code: "Space",
            keyCode: 32,
            which: 32,
            bubbles: true,
          });
          element3.dispatchEvent(keyEvent);
          element3.dispatchEvent(
            new Event("input", {
              bubbles: true,
            }),
          );
        }
        break;
      case "clozeformula":
        const element4 = await waitForElement("textarea", 5000, element2);
        if (element4) {
          if (value4.answerValues.length > 1) {
            const items2 = Array.from(element2.querySelectorAll("textarea"));
            for (let index3 = 0; index3 < items2.length; index3++)
              await typeText(String(value4.answerValues[index3]), items2[index3]);
          } else {
            await typeText(String(value4.answerValues[0]), element4);
          }
        }
        break;
      case "clozetext":
        const element5 = await waitForElement("input[type='text']", 5000, element2);
        if (element5) {
          applyLearnosityTextAnswers(element2, value4.answerValues, "input[type='text']");
        }
        break;
      case "association":
        const value5 = await helper242(".lrn_btn_drag", 5000, element2);
        if (!value5) {
          break;
        }
        for (let index3 = 0; index3 < value4.answerValues.length; index3++) {
          let value6 = value4.answerValues[index3];
          if (value6.answer) {
            value6 = value6.answer;
          }
          const value7 = value5.find((item) => {
              return item.innerText.trim().includes(value6.trim());
            }),
            element6 = element2.querySelector('.lrn_dropzone[data-inputid="' + index3 + '"]');
          if (value7 && element6) {
            value7.click();
            element6.click();
          }
        }
        break;
      case "clozeassociation":
      case "imageclozeassociation": {
        const value6 = await helper242(".lrn_btn_drag", 5000, element2);
        if (!value6) {
          break;
        }
        for (let index3 = 0; index3 < value4.answerValues.length; index3++) {
          let value7 = value4.answerValues[index3];
          if (value7 && typeof value7 === "object") {
            value7 = value7.answer ?? value7;
          }
          let value8;
          if (typeof value7 === "number") {
            value8 = value6.find((item) => {
              return parseInt(item.getAttribute("data-response-index") ?? "", 10) === value7;
            });
          } else {
            const trimmed = String(value7).trim();
            value8 = value6.find((item) => {
              const trimmed2 = (
                  item.querySelector(".lrn_item")?.innerText ??
                  item.innerText ??
                  ""
                ).trim(),
                value10 = item.getAttribute("aria-label")?.trim() ?? "";
              return (
                (trimmed2 &&
                  (trimmed2 === trimmed || trimmed2.includes(trimmed) || trimmed.includes(trimmed2))) ||
                (value10 && (value10.includes(trimmed) || trimmed.includes(value10)))
              );
            });
          }
          const value9 =
            element2.querySelector('.lrn_dropzone[data-inputid="' + index3 + '"]') ??
            element2.querySelector('.lrn_cloze_response.lrn_dropzone[data-index="' + index3 + '"]');
          value8 && value9
            ? (value8.click(), value9.click())
            : console.warn(
                "" + config.BRAND_NAME + ": clozeassociation box " + index3 + " unplaced:",
                value7,
              );
        }
        break;
      }
      default:
        console.warn("" + config.BRAND_NAME + ": Unsupported answer type: " + value4.type);
        showModal(
          "Internal Server Error",
          "Question type not supported yet. Please submit a bug report.",
        );
        break;
    }
  }
  helper223();
  if (helper201(arg1, "autoSubmitFeature")) {
    const submitElement = globalThis.frames[0].document.getElementById("submit");
    scheduleSubmit(
      arg1,
      helper253(arg2.children.length),
      () => {
        submitElement.click();
        const element2 = globalThis.frames[0].document.querySelector(
          "#submitConfirmMessage .buttons .submit",
        );
        return element2.click();
      },
      submitElement,
    );
  }
}
/* qGv71eT → jQILkj5 */
function waitForCondition(test2, timeout2 = 100, arg1 = 10000) {
  return new Promise((resolve2, reject) => {
    const value2 = Date.now(),
      value3 = setInterval(() => {
        if (test2()) {
          clearInterval(value3);
          resolve2();
        } else {
          if (Date.now() - value2 > arg1) {
            clearInterval(value3);
            reject(new Error("Timeout waiting for condition"));
          }
        }
      }, timeout2);
  });
}
/* gIwQk7r */
function helper365() {
  const value2 = document.getElementById("assessment-dialog-title")?.parentElement;
  if (!value2) {
    return undefined;
  }
  return Array.from(value2.querySelectorAll("button")).find((item) => {
    return item.innerText.trim().toLowerCase() === "ok";
  });
}
/* DTJ7_E → k6zQF4 */
async function handleNovaMessages(arg1) {
  let value2 = null;
  window.addEventListener("message", async (event2) => {
    if (event2.origin !== "https://nova-player.edgenuity.com") {
      return;
    }
    if (event2.data.type === "showModal") {
      showModal(event2.data.title, event2.data.content);
      return;
    }
    if (event2.data.type !== "nexusNovaInit") {
      return;
    }
    if (event2.source) {
      event2.source.postMessage(
        {
          type: "nexusNovaInitAck",
        },
        {
          targetOrigin: "*",
        },
      );
    }
    if (value2 === event2.data.launchId) {
      return;
    }
    value2 = event2.data.launchId;
    try {
      const items2 = Array.from(document.querySelectorAll("span.grade")),
        filtered = items2.filter((item) => {
          return helper204(item);
        }),
        value3 = items2.some((item) => {
          return item.textContent?.toLowerCase().includes("in progress");
        });
      if (filtered.length > 0 && !value3) {
        return;
      }
      const value4 = await fetch(
        "https://lmnt-service-prod.courseware-prod.imaginelearning.com/launches/requests/" +
          event2.data.launchId,
        {
          credentials: "omit",
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:145.0) Gecko/20100101 Firefox/145.0",
            Accept: "application/vnd.launchrequest.v1+json",
            "Accept-Language": "en-US,en;q=0.5",
            "Sec-Fetch-Dest": "empty",
            "Sec-Fetch-Mode": "cors",
            "Sec-Fetch-Site": "cross-site",
            Pragma: "no-cache",
            "Cache-Control": "no-cache",
          },
          referrer: "https://nova-player.edgenuity.com/",
          method: "GET",
          mode: "cors",
        },
      );
      if (!value4.ok) {
        showModal("Script Error", "Failed to initialize Nova module (HTTP " + value4.status + ").");
        return;
      }
      const data2 = await value4.json(),
        value5 = data2?.integrations?.assessment_initializations?.[0];
      if (!value5?.security || !value5?.request) {
        showModal(
          "Script Error",
          "Unexpected Nova launch data format. The activity structure may have changed \u2014 please report this.",
        );
        return;
      }
      const value6 = new URLSearchParams();
      value6.append("action", "get");
      value6.append("security", JSON.stringify(value5.security));
      value6.append("request", JSON.stringify(value5.request));
      const value7 = value5.security.consumer_key,
        value8 = value5.request.session_id,
        value9 = await fetch(
          "https://items.learnosity.com/v2025.2.LTS/activity?&a=get&c=" + value7 + "&s=" + value8,
          {
            credentials: "omit",
            headers: {
              Accept: "*/*",
              "Accept-Language": "en-US,en;q=0.5",
              "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
              "Sec-Fetch-Dest": "empty",
              "Sec-Fetch-Mode": "cors",
              "Sec-Fetch-Site": "same-origin",
              "Cache-Control": "no-cache",
            },
            referrer: "https://items.learnosity.com/v2025.2.LTS/xdomain",
            body: value6.toString(),
            method: "POST",
            mode: "cors",
          },
        );
      if (!value9.ok) {
        showModal("Script Error", "Failed to fetch activity data (HTTP " + value9.status + ").");
        return;
      }
      const data3 = await value9.json();
      if (!data3?.data?.apiActivity?.questionsApiActivity?.questions) {
        return;
      }
      let value10;
      for (let index2 = 0; index2 < 30; index2++) {
        value10 = document.getElementById("activity-title")?.innerText.trim() || undefined;
        if (value10) {
          break;
        }
        await helper205(100);
      }
      if (!value10) {
        showToast("\u26A0\uFE0F Nova: Could not find activity title \u2014 skipping", 5000);
        return;
      }
      if (value10.includes("Project") && helper201(arg1, "autoProjectFeature")) {
        if (event2.source) {
          event2.source.postMessage(
            {
              type: "nexusAutoProject",
            },
            {
              targetOrigin: "*",
            },
          );
        }
        return;
      }
      ("autoAssignmentFeature");
      ("autoAssessmentFeature");
      let value11 = "autoInstructionFeature",
        value12 = value11;
      if (value10.includes("Assignment")) {
        value12 = "autoAssignmentFeature";
      } else {
        if (helper259(value10.trim())) {
          value12 = "autoAssessmentFeature";
        }
      }
      if (!helper201(arg1, value12)) {
        return;
      }
      try {
        const value13 = await requestJson(arg1, "/api/answers/learnosity", {
          activityRes: data3,
        }).catch((arg12) => {
          const value14 = arg12?.responseHeaders?.["X-Error-ID"];
          showModal(
            "Internal Server Error",
            formatRequestError(arg12),
          );
          throw arg12;
        });
        showToast("\u2728 Answering Nova questions...", -1);
        if (event2.source) {
          event2.source.postMessage(
            {
              type: "nexusAnswerQuestion",
              answers: value13.answers,
            },
            {
              targetOrigin: "*",
            },
          );
        }
        if (arg1.customBackend && value13.unresolved?.length) { showModal("Missing Activity Answers", "Some question answers were not present in the activity response. Please complete them manually."); return; }
        const novaResult = await new Promise((resolve2) => {
          const onResult = (event3) => {
            if (event3.origin !== "https://nova-player.edgenuity.com") {
              return;
            }
            if (event3.data.type !== "nexusAnswerQuestionCallback") {
              return;
            }
            window.removeEventListener("message", onResult);
            resolve2(event3.data);
          };
          window.addEventListener("message", onResult);
        });
        if (arg1.customBackend && novaResult.allApplied !== true) { showModal("Answer Not Applied", "Some question controls could not be filled. Please complete them manually."); return; }
        helper223();
        const handler = () => {
          const handler2 = () => {
            if (event2.source) {
              event2.source.postMessage(
                {
                  type: "nexusSubmitQuestions",
                },
                {
                  targetOrigin: "*",
                },
              );
            }
          };
          if (helper259(value10)) {
            if (helper201(arg1, "autoSubmitFeature")) {
              const value14 = helper253(data3.data.apiActivity.questionsApiActivity.questions.length);
              scheduleSubmit(arg1, value14, handler2, null, undefined, (arg12) => {
                if (event2.source) {
                  event2.source.postMessage(
                    {
                      type: "nexusUpdateSubmitInterval",
                      interval: arg12,
                    },
                    {
                      targetOrigin: "*",
                    },
                  );
                }
              });
            }
          } else {
            if (helper201(arg1, "autoAdvanceFeature")) {
              const value14 = value10.includes("Assignment") ? "assignment" : "ungraded";
              scheduleAdvance(arg1, handler2, value14);
            }
          }
        };
        handler();
      } catch (HJAREO) {
        showModal("Internal Server Error", "Error getting answer for text question.");
        return console.error(
          "" + config.BRAND_NAME + ": Error getting answer for text question:",
          HJAREO,
        );
      }
    } catch (HJAREO) {
      console.error("" + config.BRAND_NAME + ": Unhandled error in Nova handler:", HJAREO);
      showModal(
        "Script Error",
        "An unexpected error occurred while processing the Nova activity. Please check the console and report this bug.",
      );
    }
  });
}
/* WDSD_L */
function helper366(arg1) {
  const value2 = arg1.cloneNode(true);
  value2.querySelectorAll("[aria-label]").forEach((item) => {
    if (!item.parentNode) {
      return;
    }
    const value3 =
      item.getAttribute("role") === "math" ||
      item.classList.contains("wnr-cctext-mathEntity-container") ||
      Boolean(item.querySelector("mjx-container, math"));
    if (value3) {
      const value4 = item.getAttribute("aria-label") || "";
      if (value4) {
        item.replaceWith(document.createTextNode(" " + value4 + " "));
      }
    }
  });
  value2.querySelectorAll("img").forEach((item) => {
    if (!item.parentNode) {
      return;
    }
    const value3 = item.getAttribute("alt") || "";
    if (value3) {
      item.replaceWith(document.createTextNode(" [Figure: " + value3 + "] "));
    }
  });
  value2.querySelectorAll("style, script").forEach((item) => {
    return item.remove();
  });
  return (value2.textContent || "").replace(new RegExp("\\s+", "g"), " ").trim();
}
/* Dx0ePfK → QIY5kpU */
async function helper367(arg1) {
  const options2 = {};
  if (!arg1.length) {
    return options2;
  }
  await Promise.all(arg1.map(async item => {
    const element2 = await findLearnosityContainer(document,{questionId:item},{timeoutMs:4000});
    if (!element2) {
      return;
    }
    const value2 = element2.closest(".wnr-ccquestion-question-container") ?? element2.closest(".wnr-ccquestion-item-item-container") ?? element2,
      wnrCcquestionItemPassageSectionElement = value2.querySelector(
        ".wnr-ccquestion-item-passage-section",
      ),
      value3 = wnrCcquestionItemPassageSectionElement
        ? helper366(wnrCcquestionItemPassageSectionElement).slice(0, 4000)
        : "",
      options3 = {};
    const readPrompt = () => {
      const clone = value2.cloneNode(true);
      clone.querySelectorAll('.lrn_texteditor_editable,.cke_editable,[contenteditable="true"],[role="textbox"],textarea,input,select,button,[role="toolbar"],.cke_top,.cke_bottom,[hidden],[aria-hidden="true"],script,style,.nexusmodal').forEach(node => node.remove());
      return helper366(clone).slice(0,8000);
    };
    const questionText = await waitForAnswerControls(value2,readPrompt,{timeoutMs:4000}) ?? "";
    element2.querySelectorAll("li.lrn-mcq-option").forEach((item2) => {
      const value4 = item2.querySelector("input")?.getAttribute("value"),
        value5 = item2.querySelector("img")?.getAttribute("alt")?.trim();
      if (value4 && value5) {
        options3[value4] = value5;
      }
    });
    if (questionText || value3 || Object.keys(options3).length) {
      options2[item] = {
        question: questionText,
        passage: value3,
        options: options3,
      };
    }
  }));
  return options2;
}
/* ZiFCGt → QbUpeC */
async function markChoices(arg1) {
  const container = arg1.closest("li.lrn-mcq-option"),
    value2 = arg1.type !== "checkbox",
    handler = () => {
      return container ? container.classList.contains("lrn_selected") : arg1.checked;
    };
  if (!handler()) {
    await helper205(500);
  }
  for (let index2 = 0; index2 < 12; index2++) {
    if (!handler()) {
      if (!arg1.checked) {
        arg1.click();
        if (!arg1.checked) {
          arg1.checked = true;
        }
      } else {
        if (value2) {
          arg1.click();
        }
      }
      arg1.dispatchEvent(
        new Event("input", {
          bubbles: true,
        }),
      );
      arg1.dispatchEvent(
        new Event("change", {
          bubbles: true,
        }),
      );
      await helper205(250);
      continue;
    }
    await helper205(350);
    if (handler()) {
      return true;
    }
  }
  return handler();
}
const state368 = new Set();
/* JfHSZXF → hzRI3f */
async function handleLearnosity(arg1) {
  let generation = 0;
  const listener = async (event2) => {
    const currentGeneration = ++generation;
    const captured = event2.origin === "https://items.learnosity.com" || (event2.origin === window.location.origin && event2.data?.type === "nexusActivityResponse");
    if (
      captured &&
      window.location.href.includes("review") &&
      window.location.href.includes("student.ex") &&
      SharedState.getInstance().get("reviewSaveEnabled") !== false
    ) {
      const value2 = await helper213(event2.data);
      if (!value2 || !value2.responseText) {
        return;
      }
      const value3 = await helper213(value2.responseText),
        value4 = value3?.data?.apiActivity?.questionsApiActivity?.questions;
      if (!Array.isArray(value4) || !value4.length) {
        return;
      }
      if (
        !value4.some((item) => {
          return item?.validation;
        })
      ) {
        return;
      }
      const value5 = value4
        .map((item) => {
          return item?.metadata?.sheet_reference;
        })
        .filter(Boolean)
        .join(",");
      if (value5 && state368.has(value5)) {
        return;
      }
      if (value5) {
        state368.add(value5);
      }
      requestJson(arg1, "/api/answers/learnosity", {
        activityRes: value3,
      }).catch(() => {});
      return;
    }
    if (
      captured &&
      !window.location.href.includes("review") &&
      window.location.href.includes("student.ex")
    ) {
      const parsed = await helper213(event2.data);
      if (!parsed?.responseText) {
        return;
      }
      const parsed2 = await helper213(parsed.responseText),
        value2 = document.getElementById("activity-title")?.innerText.trim();
      if (!value2 || !Array.isArray(parsed2?.data?.apiActivity?.questionsApiActivity?.questions)) {
        return;
      }
      const value3 =
        (parsed2?.data?.apiActivity?.questionsApiActivity?.questions ?? []).some((item) => {
          return item?.type === "audio";
        }) || Boolean(document.querySelector(".lrn_btn.lrn_audio_button.lrn_record"));
      if (value3) {
        if (!helper201(arg1, "skipLanguageFeature")) {
          showModal(
            "Manual Input Required",
            "This is an audio/speaking question that has to be completed manually. Turn on the language-activity skipper to have Nexus handle these automatically.",
          );
        }
        return;
      }
      let value4 = "autoInstructionFeature",
        value5 = value4;
      if (value2.includes("Assignment")) {
        value5 = "autoAssignmentFeature";
      } else {
        if (helper259(value2.trim())) {
          value5 = "autoAssessmentFeature";
        }
      }
      if (!helper201(arg1, value5)) {
        return;
      }
      const navFooterBarElement = document.getElementById("nav-footer-bar"),
        value6 = Array.from(navFooterBarElement?.getElementsByTagName("p") ?? []),
        value7 = value6.find((item) => {
          return item.innerText.includes("of");
        }) ?? (arg1.customBackend ? {innerText:"1 of 1"} : null);
      if (!value7) {
        return;
      }
      const value8 = value7.innerText.split(" of ").map((item) => {
          return parseInt(item, 10);
        }),
        value9 = value8[0],
        value10 = value8[1],
        value11 = Number.isFinite(value9) && Number.isFinite(value10) && value10 >= 1 && value9 >= 1;
      let value12 = value10;
      if (value5 === "autoAssessmentFeature" && value11) {
        const value16 = SharedState.getInstance().get("edgeExQuestionsToAnswer");
        let HJAREO = value16?.target;
        if (!value16 || value16.total !== value10 || value9 === 1) {
          const value17 = parseInt(
              String(arg1.GM_getValue(autoAssessmentMinGradeRangeSetting, state254)).replace("%", ""),
              10,
            ),
            value18 = parseInt(
              String(arg1.GM_getValue(autoAssessmentMaxGradeRangeSetting, state254)).replace("%", ""),
              10,
            ),
            value19 = Number.isFinite(value17) ? value17 : 100,
            value20 = Number.isFinite(value18) ? value18 : 100,
            value21 = helper209(value19, value20);
          HJAREO = Math.ceil((value21 / 100) * value10);
          if (HJAREO > value10) {
            HJAREO = value10;
          }
          if (HJAREO < 1) {
            HJAREO = 1;
          }
          SharedState.getInstance().set("edgeExQuestionsToAnswer", {
            total: value10,
            target: HJAREO,
          });
        }
        value12 = HJAREO ?? value10;
      }
      const value13 = value5 === "autoAssessmentFeature" && value11 && value9 > value12,
        value14 = SharedState.getInstance().get("questionComponentsEx") ?? [];
      if (!value14) {
        SharedState.getInstance().set("questionComponentsEx", []);
      }
      let value15,
        flag = false,
        missingActivityAnswers = [];
      try {
        if (!value13) {
          let value16 = null;
          if (value5 === "autoAssessmentFeature") {
            value16 = setTimeout(() => {
              showToast("Reading answers from activity data...", -1);
            }, 3500);
            const value18 = await requestJson(arg1, "/api/answers/improv", {
              itemIds: parsed2.data.apiActivity.questionsApiActivity.questions.map((item) => {
                return item.metadata?.sheet_reference ?? item.reference ?? item.response_id ?? item.id;
              }),
            }).catch(() => {});
            value15 = value18?.answers;
          }
          const filtered = (parsed2.data.apiActivity.questionsApiActivity.questions ?? [])
              .map((item) => {
                return item.metadata?.sheet_reference ?? item.reference ?? item.response_id ?? item.id;
              })
              .filter(Boolean),
            uniqueValues = new Set(
              (value15 ?? []).map((item) => {
                return item.questionId;
              }),
            ),
            filtered2 = filtered.filter((item) => {
              return !uniqueValues.has(item);
            });
          if (!value15 || value15.length === 0 || filtered2.length > 0) {
            const value18 = await helper367(filtered),
              SSPQUXo = await requestJson(arg1, "/api/answers/learnosity", {
                activityRes: parsed2,
                components: value14[value9 - 1],
                questionContext: value18,
              }).catch((arg12) => {
                if (!value15 || value15.length === 0) {
                  const value19 = arg12.responseHeaders?.["X-Error-ID"];
                  showModal(
                    "Internal Server Error",
                    formatRequestError(arg12),
                  );
                  throw arg12;
                }
                return null;
              });
            if (SSPQUXo) {
              missingActivityAnswers = SSPQUXo.unresolved ?? [];
              if (SSPQUXo.ai?.status === "error") {
                missingActivityAnswers = missingActivityAnswers.map(item => ({...item, reason: SSPQUXo.ai.code + ": " + SSPQUXo.ai.message}));
              }
              const value19 = SSPQUXo.answers ?? [];
              if (!value15 || value15.length === 0) {
                value15 = value19;
              } else {
                const uniqueValues2 = new Set(
                  value15.map((item) => {
                    return item.questionId;
                  }),
                );
                for (const item of value19)
                  if (!uniqueValues2.has(item.questionId)) {
                    value15.push(item);
                  }
              }
            }
          }
          if (value16) {
            clearTimeout(value16);
          }
          if (arg1.customBackend && currentGeneration !== generation) return;
          helper223();
          const handler = (arg12) => {
              if (!arg12) {
                return false;
              }
              if (arg12.type === "mcq" || arg12.type === "tokenhighlight") {
                return true;
              }
              const value18 = arg12.answerValues;
              return Array.isArray(value18) ? value18.length > 0 : Boolean(value18);
            },
            filtered3 = filtered.filter((item) => {
              return !handler(
                (value15 ?? []).find((item2) => {
                  return item2.questionId === item;
                }),
              );
            });
          if (filtered3.length > 0) {
            flag = true;
            const personalInput = filtered3.every(id => missingActivityAnswers.some(item => item.questionId === id && item.reason === "user_input_required"));
            showModal(
              arg1.customBackend ? (personalInput ? "Your Input Is Needed" : "Activity Answers Missing") : "No Answer Found",
              arg1.customBackend
                ? formatRequestError(new Error(personalInput
                    ? "This checklist asks about your own work. Select the items you included, then continue."
                    : "The activity response could not supply every answer. " + (missingActivityAnswers.length ? [...new Set(missingActivityAnswers.map(item => item.type + ": " + item.reason))].join("; ") : "Question references did not match the page.") + ". Complete the remaining questions manually."))
                : "We couldn't find an answer for one or more questions on this page. Please answer manually, then submit to continue.",
            );
          }
          const value17 = helper204(
            document.querySelector(".wnr-ccquestion-item-item-multipart-gated-banner"),
          );
          if (value17) {
            while (true) {
              const element2 = document.querySelector(
                ".wnr-ccquestion-question-item-container:not(.wnr-ccquestion-question-completed)",
              );
              if (!element2) {
                break;
              }
              const container = element2.closest(".wnr-ccquestion-question-container");
              container.scrollIntoView({
                block: "center",
              });
              const filtered4 = value15.filter((item) => {
                return Boolean(
                  container.querySelector(
                    '[data-reference="' + globalThis.CSS.escape(item.questionId) + '"]',
                  ),
                );
              });
              for (const item of filtered4)
                try {
                  if (arg1.customBackend) {
                    const question = await findLearnosityContainer(container,item,{isCurrent:()=>currentGeneration===generation});
                    const applied = await applyLearnosityAnswer(question, item, {orderList:helper250,isCurrent:()=>currentGeneration===generation});
                    if (!applied.applied && applied.reason === "question_changed") return;
                    if (!applied.applied) { flag = true; throw new Error("Answer could not be applied: " + (applied.reason || item.type)); }
                    continue;
                  }
                  switch (item.type) {
                    case "mcq":
                      if (!item.answerValues?.length) {
                        const elements2 = container.querySelectorAll("input"),
                          value21 = Math.floor(Math.random() * elements2.length);
                        elements2[value21].click();
                        break;
                      }
                      for (const item2 of item.answerValues) {
                        const element4 = container.querySelector('input[value="' + item2 + '"]');
                        if (!element4) {
                          throw new Error("Input not found for value " + item2);
                        }
                        await waitUntilVisible(element4);
                        await markChoices(element4);
                      }
                      break;
                    case "tokenhighlight":
                      if (!item.answerValues) {
                        break;
                      }
                      for (const item2 of item.answerValues) {
                        const element4 = container.querySelector(
                          'span[data-index="' + item2 + '"] span.lrn_token',
                        );
                        if (element4) {
                          element4.click();
                        } else {
                          throw new Error("Button not found:" + element4);
                        }
                      }
                      break;
                    case "clozedropdown":
                      for (let index2 = 0; index2 < item.answerValues.length; index2++) {
                        const value21 = item.answerValues[index2],
                          element4 = container.querySelector('select[data-inputid="' + index2 + '"]');
                        if (element4) {
                          element4.value = value21;
                          const value22 = new Event("change", {
                            bubbles: true,
                            cancelable: true,
                          });
                          element4.dispatchEvent(value22);
                        } else {
                          throw new Error("Select not found:" + element4);
                        }
                      }
                      break;
                    case "association":
                      const value19 = Array.from(container.querySelectorAll(".lrn_assoc_row")).map(
                          (item2) => {
                            const lrnAssocQuestionElement = item2.querySelector(".lrn_assoc_question"),
                              lrnDropzoneElement = item2.querySelector(".lrn_dropzone");
                            return {
                              questionElem: lrnAssocQuestionElement,
                              dropzone: lrnDropzoneElement,
                            };
                          },
                        ),
                        items2 = Array.from(container.querySelectorAll(".lrn_btn_drag"));
                      for (const [c1cnRm, jKeAZK] of item.answerValues.entries()) {
                        const value21 =
                            typeof jKeAZK === "string"
                              ? {
                                  stem: undefined,
                                  answer: jKeAZK,
                                  audioUrl: undefined,
                                }
                              : jKeAZK,
                          { stem: AfNyJYs, answer: ydS6EBr, audioUrl: gD5d3z } = value21;
                        if (ydS6EBr === undefined) {
                          console.warn(
                            "" + config.BRAND_NAME + ": Skipping association entry with no answer:",
                            jKeAZK,
                          );
                          continue;
                        }
                        let value22 = value19.find((item2) => {
                          if (!AfNyJYs) {
                            const value24 = item2.dropzone;
                            if (!value24) {
                              throw new Error("Dropzone not found:" + value24);
                            }
                            return (
                              value24 &&
                              value24.getAttribute("aria-label") &&
                              value24.getAttribute("aria-label").includes(gD5d3z)
                            );
                          }
                          return (
                            item2.questionElem &&
                            (item2.questionElem.innerText.includes(AfNyJYs) ||
                              AfNyJYs.includes(item2.questionElem.innerText))
                          );
                        });
                        if (!value22) {
                          value22 = value19[c1cnRm];
                        }
                        const { dropzone: xS_gVt } = value22,
                          value23 = items2.find((item2) => {
                            return (
                              item2.getAttribute("aria-label")?.includes(ydS6EBr) ||
                              ydS6EBr.includes(item2.getAttribute("aria-label"))
                            );
                          });
                        if (!value23) {
                          console.warn("" + config.BRAND_NAME + ": Draggable not found:", ydS6EBr);
                          continue;
                        }
                        value23.click();
                        xS_gVt.click();
                      }
                      break;
                    case "classification":
                      const elements = container.querySelectorAll(".lrn_btn_drag");
                      await waitUntilVisible(elements[0]);
                      if (!elements) {
                        throw new Error("Classification drag elements not found:" + elements);
                      }
                      for (let index2 = 0; index2 < item.answerValues.length; index2++) {
                        const value21 = item.answerValues[index2];
                        for (const item2 of value21) {
                          let value22;
                          typeof item2 === "number"
                            ? (value22 = Array.from(elements).find((item3) => {
                                return (
                                  parseInt(item3.getAttribute("data-response-index") ?? "") === item2
                                );
                              }))
                            : (value22 = Array.from(elements).find((item3) => {
                                return item2 === item3.innerText;
                              }));
                          const value23 = container
                            .querySelector('.lrn_response_container[data-inputid="' + index2 + '"]')
                            ?.querySelector(".lrn_dropzone");
                          if (value22 && value23) {
                            value22.click();
                            value23.click();
                          }
                        }
                      }
                      break;
                    case "clozeassociation":
                    case "imageclozeassociation": {
                      const value21 = await helper242(".lrn_btn_drag", 5000, container);
                      if (!value21) {
                        break;
                      }
                      for (let index2 = 0; index2 < item.answerValues.length; index2++) {
                        let value22 = item.answerValues[index2];
                        if (value22 && typeof value22 === "object") {
                          value22 = value22.answer ?? value22;
                        }
                        let value23;
                        if (typeof value22 === "number") {
                          value23 = value21.find((item2) => {
                            return (
                              parseInt(item2.getAttribute("data-response-index") ?? "", 10) === value22
                            );
                          });
                        } else {
                          const trimmed = String(value22).trim();
                          value23 = value21.find((item2) => {
                            const trimmed2 = (
                                item2.querySelector(".lrn_item")?.innerText ??
                                item2.innerText ??
                                ""
                              ).trim(),
                              value25 = item2.getAttribute("aria-label")?.trim() ?? "";
                            return (
                              (trimmed2 &&
                                (trimmed2 === trimmed ||
                                  trimmed2.includes(trimmed) ||
                                  trimmed.includes(trimmed2))) ||
                              (value25 && (value25.includes(trimmed) || trimmed.includes(value25)))
                            );
                          });
                        }
                        const value24 =
                          container.querySelector('.lrn_dropzone[data-inputid="' + index2 + '"]') ??
                          container.querySelector(
                            '.lrn_cloze_response.lrn_dropzone[data-index="' + index2 + '"]',
                          );
                        value23 && value24
                          ? (value23.click(), value24.click())
                          : console.warn(
                              "" + config.BRAND_NAME + ": clozeassociation box " + index2 + " unplaced:",
                              value22,
                            );
                      }
                      break;
                    }
                    case "longtextV2":
                      const element3 = await waitForElement(".lrn_texteditor_editable", 5000, container);
                      await waitUntilVisible(element3);
                      if (element3) {
                        element3.innerHTML = "";
                        const pElement = document.createElement("p");
                        pElement.textContent = item.answerValues[0];
                        element3.appendChild(pElement);
                        element3.focus();
                        const keyEvent = new KeyboardEvent("keydown", {
                          key: " ",
                          code: "Space",
                          keyCode: 32,
                          which: 32,
                          bubbles: true,
                        });
                        element3.dispatchEvent(keyEvent);
                        element3.dispatchEvent(
                          new Event("input", {
                            bubbles: true,
                          }),
                        );
                      } else {
                        throw new Error("Textbox not found:" + element3);
                      }
                      break;
                    case "clozetext":
                    case "clozeformula":
                      await waitForElement(".lrn_cloze_response", 5000, container).catch(() => {
                        return null;
                      });
                      const textareaElement = container.querySelector("textarea");
                      if (textareaElement) {
                        if (item.answerValues.length > 1) {
                          const items3 = Array.from(container.querySelectorAll("textarea"));
                          for (let index2 = 0; index2 < items3.length; index2++) {
                            let value21 = Array.isArray(item.answerValues[index2])
                              ? item.answerValues[index2][0].value
                              : item.answerValues[index2];
                            if (value21.includes("frac")) {
                              const value22 = value21.match(
                                new RegExp("\\\\frac\\{(.*?)\\}\\{(.*?)\\}", ""),
                              );
                              if (value22) {
                                value21 = "" + value22[1] + "/" + value22[2];
                              }
                            }
                            items3[index2].value = "";
                            items3[index2].dispatchEvent(
                              new Event("input", {
                                bubbles: true,
                              }),
                            );
                            await typeText(String(value21), items3[index2]);
                          }
                        } else {
                          let value21 = Array.isArray(item.answerValues[0])
                            ? item.answerValues[0][0].value
                            : item.answerValues[0];
                          if (value21.includes("frac")) {
                            const value22 = value21.match(
                              new RegExp("\\\\frac\\{(.*?)\\}\\{(.*?)\\}", ""),
                            );
                            if (value22) {
                              value21 = "" + value22[1] + "/" + value22[2];
                            }
                          }
                          textareaElement.value = "";
                          textareaElement.dispatchEvent(
                            new Event("input", {
                              bubbles: true,
                            }),
                          );
                          await typeText(String(value21), textareaElement);
                        }
                      } else {
                        applyLearnosityTextAnswers(container, item.answerValues);
                      }
                      break;
                    case "choicematrix":
                      const value20 = Array.from(container.querySelectorAll(".lrn_stem")).map(
                        (item2) => {
                          const innerText2 = item2.querySelector(".lrn-stem-text").innerText,
                            items3 = Array.from(item2.querySelectorAll("input[type='radio']"));
                          return {
                            question: innerText2,
                            inputzones: items3,
                          };
                        },
                      );
                      for (const item2 of item.answerValues) {
                        const { stem: AfNyJYs, answer: jN9Suj } = item2,
                          value21 = value20.find((item3) => {
                            return item3.question.includes(AfNyJYs);
                          });
                        if (!value21) {
                          console.warn("" + config.BRAND_NAME + ": Question not found:", AfNyJYs);
                          continue;
                        }
                        const { inputzones: ixNXwO4 } = value21,
                          value22 = ixNXwO4.find((item3) => {
                            return Number(item3.value) === jN9Suj;
                          });
                        if (!value22) {
                          console.warn("" + config.BRAND_NAME + ": Input zone not found");
                          continue;
                        }
                        value22.click();
                      }
                      break;
                    case "audio":
                      return;
                    case "text": {
                      if (!item.answerValues?.length) {
                        break;
                      }
                      const value21 = item.answerValues[0],
                        value22 = Array.isArray(value21)
                          ? value21[0].value
                          : typeof value21 === "string"
                            ? value21
                            : (value21?.answer ?? value21?.value ?? "");
                      if (!value22) {
                        break;
                      }
                      const HJAREO =
                        container.querySelector("textarea") ||
                        container.querySelector('input[type="text"], input:not([type])');
                      if (!HJAREO) {
                        break;
                      }
                      HJAREO.value = "";
                      HJAREO.dispatchEvent(
                        new Event("input", {
                          bubbles: true,
                        }),
                      );
                      await typeText(String(value22), HJAREO);
                      break;
                    }
                    case "orderlist":
                    default:
                      console.warn("" + config.BRAND_NAME + ": Unsupported answer type: " + item.type);
                      showModal(
                        "Internal Server Error",
                        "Question type not supported yet. Please submit a bug report.",
                      );
                      break;
                  }
                } catch (error2) {
                  if (arg1.customBackend) { flag = true; showModal("Answer Not Applied", formatRequestError(error2)); }
                  const value19 =
                    error2 instanceof Error
                      ? "" + error2.name + ": " + error2.message
                      : typeof error2 === "string"
                        ? error2
                        : JSON.stringify(error2);
                  console.error(
                    "" +
                      config.BRAND_NAME +
                      ": failed to apply answer for " +
                      item.questionId +
                      " (type=" +
                      item.type +
                      "), skipping: " +
                      value19,
                  );
                }
              if (flag) return;
              await helper205(1000);
              await helper245("#nav-footer-bar button", "Submit").then((arg12) => {
                helper249(arg12);
              });
              const value18 = await waitForPlayer(container);
              if (!value18) {
                break;
              }
            }
            return;
          }
          for (const item of value15) {
            const element2 = arg1.customBackend
              ? await findLearnosityContainer(document,item,{isCurrent:()=>currentGeneration===generation})
              : document.querySelector('[data-reference="' + item.questionId + '"]');
            if (!element2) {
              if (arg1.customBackend) flag = true;
              console.warn("" + config.BRAND_NAME + ": Question container not found:", item.questionId);
              continue;
            }
            try {
              if (arg1.customBackend) {
                const applied = await applyLearnosityAnswer(element2, item, {orderList:helper250,isCurrent:()=>currentGeneration===generation});
                if (!applied.applied && applied.reason === "question_changed") return;
                    if (!applied.applied) { flag = true; throw new Error("Answer could not be applied: " + (applied.reason || item.type)); }
                continue;
              }
              switch (item.type) {
                case "mcq":
                  if (!item.answerValues?.length) {
                    const elements = element2.querySelectorAll("input"),
                      value21 = Math.floor(Math.random() * elements.length);
                    elements[value21].click();
                    break;
                  }
                  for (const item2 of item.answerValues) {
                    const element4 = await waitForElement(
                      'input[value="' + item2 + '"]',
                      5000,
                      element2,
                    );
                    await markChoices(element4);
                  }
                  break;
                case "tokenhighlight":
                  if (!item.answerValues) {
                    break;
                  }
                  for (const item2 of item.answerValues) {
                    const element4 = element2.querySelector(
                      'span[data-index="' + item2 + '"] span.lrn_token',
                    );
                    element4.click();
                  }
                  break;
                case "clozedropdown":
                  for (let index2 = 0; index2 < item.answerValues.length; index2++) {
                    const value21 = item.answerValues[index2],
                      element4 = element2.querySelector('select[data-inputid="' + index2 + '"]');
                    if (element4) {
                      element4.value = value21;
                      const value22 = new Event("change", {
                        bubbles: true,
                        cancelable: true,
                      });
                      element4.dispatchEvent(value22);
                    }
                  }
                  break;
                case "association":
                  const value18 = Array.from(element2.querySelectorAll(".lrn_assoc_row")).map(
                      (item2) => {
                        const lrnAssocQuestionElement = item2.querySelector(".lrn_assoc_question"),
                          lrnDropzoneElement = item2.querySelector(".lrn_dropzone");
                        return {
                          questionElem: lrnAssocQuestionElement,
                          dropzone: lrnDropzoneElement,
                        };
                      },
                    ),
                    items2 = Array.from(element2.querySelectorAll(".lrn_btn_drag"));
                  for (const [c1cnRm, jKeAZK] of item.answerValues.entries()) {
                    const value21 =
                        typeof jKeAZK === "string"
                          ? {
                              stem: undefined,
                              answer: jKeAZK,
                              audioUrl: undefined,
                            }
                          : jKeAZK,
                      { stem: AfNyJYs, answer: ydS6EBr, audioUrl: gD5d3z } = value21;
                    if (ydS6EBr === undefined) {
                      console.warn(
                        "" + config.BRAND_NAME + ": Skipping association entry with no answer:",
                        jKeAZK,
                      );
                      continue;
                    }
                    let value22 = value18.find((item2) => {
                      if (!AfNyJYs) {
                        const value24 = item2.dropzone;
                        return (
                          value24 &&
                          value24.getAttribute("aria-label") &&
                          value24.getAttribute("aria-label").includes(gD5d3z)
                        );
                      }
                      return item2.questionElem && item2.questionElem.innerText.includes(AfNyJYs);
                    });
                    if (!value22) {
                      value22 = value18[c1cnRm];
                    }
                    const { dropzone: xS_gVt } = value22,
                      value23 = items2.find((item2) => {
                        return (
                          item2.getAttribute("aria-label")?.includes(ydS6EBr) ||
                          ydS6EBr.includes(item2.getAttribute("aria-label"))
                        );
                      });
                    if (!value23) {
                      console.warn("" + config.BRAND_NAME + ": Draggable not found:", ydS6EBr);
                      continue;
                    }
                    value23.click();
                    xS_gVt.click();
                  }
                  break;
                case "classification":
                  const value19 = await helper242(".lrn_btn_drag", null, element2);
                  if (!value19) {
                    break;
                  }
                  for (let index2 = 0; index2 < item.answerValues.length; index2++) {
                    const value21 = item.answerValues[index2];
                    for (const item2 of value21) {
                      let value22;
                      typeof item2 === "number"
                        ? (value22 = value19.find((item3) => {
                            return parseInt(item3.getAttribute("data-response-index") ?? "") === item2;
                          }))
                        : (value22 = value19.find((item3) => {
                            return item2 === item3.innerText;
                          }));
                      const value23 = element2
                        .querySelector('.lrn_response_container[data-inputid="' + index2 + '"]')
                        ?.querySelector(".lrn_dropzone");
                      if (value22 && value23) {
                        value22.click();
                        value23.click();
                      }
                    }
                  }
                  break;
                case "clozeassociation":
                case "imageclozeassociation": {
                  const value21 = await helper242(".lrn_btn_drag", 5000, element2);
                  if (!value21) {
                    break;
                  }
                  for (let index2 = 0; index2 < item.answerValues.length; index2++) {
                    let value22 = item.answerValues[index2];
                    if (value22 && typeof value22 === "object") {
                      value22 = value22.answer ?? value22;
                    }
                    let value23;
                    if (typeof value22 === "number") {
                      value23 = value21.find((item2) => {
                        return parseInt(item2.getAttribute("data-response-index") ?? "", 10) === value22;
                      });
                    } else {
                      const trimmed = String(value22).trim();
                      value23 = value21.find((item2) => {
                        const trimmed2 = (
                            item2.querySelector(".lrn_item")?.innerText ??
                            item2.innerText ??
                            ""
                          ).trim(),
                          value25 = item2.getAttribute("aria-label")?.trim() ?? "";
                        return (
                          (trimmed2 &&
                            (trimmed2 === trimmed ||
                              trimmed2.includes(trimmed) ||
                              trimmed.includes(trimmed2))) ||
                          (value25 && (value25.includes(trimmed) || trimmed.includes(value25)))
                        );
                      });
                    }
                    const value24 =
                      element2.querySelector('.lrn_dropzone[data-inputid="' + index2 + '"]') ??
                      element2.querySelector(
                        '.lrn_cloze_response.lrn_dropzone[data-index="' + index2 + '"]',
                      );
                    value23 && value24
                      ? (value23.click(), value24.click())
                      : console.warn(
                          "" + config.BRAND_NAME + ": clozeassociation box " + index2 + " unplaced:",
                          value22,
                        );
                  }
                  break;
                }
                case "longtextV2":
                  const element3 = await waitForElement(".lrn_texteditor_editable", 5000, element2);
                  if (element3) {
                    element3.innerHTML = "";
                    const pElement = document.createElement("p");
                    pElement.textContent = item.answerValues[0];
                    element3.appendChild(pElement);
                    element3.focus();
                    const keyEvent = new KeyboardEvent("keydown", {
                      key: " ",
                      code: "Space",
                      keyCode: 32,
                      which: 32,
                      bubbles: true,
                    });
                    element3.dispatchEvent(keyEvent);
                    element3.dispatchEvent(
                      new Event("input", {
                        bubbles: true,
                      }),
                    );
                  }
                  break;
                case "clozetext":
                case "clozeformula":
                  await waitForElement(".lrn_cloze_response", 5000, element2).catch(() => {
                    return null;
                  });
                  const textareaElement = element2.querySelector("textarea");
                  if (textareaElement) {
                    if (item.answerValues.length > 1) {
                      const items3 = Array.from(element2.querySelectorAll("textarea"));
                      for (let index2 = 0; index2 < items3.length; index2++) {
                        let value21 = Array.isArray(item.answerValues[index2])
                          ? item.answerValues[index2][0].value
                          : item.answerValues[index2];
                        if (value21.includes("frac")) {
                          const value22 = value21.match(
                            new RegExp("\\\\frac\\{(.*?)\\}\\{(.*?)\\}", ""),
                          );
                          if (value22) {
                            value21 = "" + value22[1] + "/" + value22[2];
                          }
                        }
                        items3[index2].value = "";
                        items3[index2].dispatchEvent(
                          new Event("input", {
                            bubbles: true,
                          }),
                        );
                        await typeText(String(value21), items3[index2]);
                      }
                    } else {
                      let value21 = Array.isArray(item.answerValues[0])
                        ? item.answerValues[0][0].value
                        : item.answerValues[0];
                      if (value21.includes("frac")) {
                        const value22 = value21.match(new RegExp("\\\\frac\\{(.*?)\\}\\{(.*?)\\}", ""));
                        if (value22) {
                          value21 = "" + value22[1] + "/" + value22[2];
                        }
                      }
                      textareaElement.value = "";
                      textareaElement.dispatchEvent(
                        new Event("input", {
                          bubbles: true,
                        }),
                      );
                      await typeText(String(value21), textareaElement);
                    }
                  } else {
                    applyLearnosityTextAnswers(element2, item.answerValues);
                  }
                  break;
                case "choicematrix":
                  const value20 = Array.from(element2.querySelectorAll(".lrn_stem")).map((item2) => {
                    const innerText2 = item2.querySelector(".lrn-stem-text").innerText,
                      items3 = Array.from(item2.querySelectorAll("input[type='radio']"));
                    return {
                      question: innerText2,
                      inputzones: items3,
                    };
                  });
                  for (const item2 of item.answerValues) {
                    const { stem: AfNyJYs, answer: jN9Suj } = item2,
                      value21 = value20.find((item3) => {
                        return item3.question.includes(AfNyJYs);
                      });
                    if (!value21) {
                      console.warn("" + config.BRAND_NAME + ": Question not found:", AfNyJYs);
                      continue;
                    }
                    const { inputzones: ixNXwO4 } = value21,
                      value22 = ixNXwO4.find((item3) => {
                        return Number(item3.value) === jN9Suj;
                      });
                    if (!value22) {
                      console.warn("" + config.BRAND_NAME + ": Input zone not found");
                      continue;
                    }
                    value22.click();
                  }
                  break;
                case "orderlist":
                  await helper250(element2, item.answerValues);
                  break;
                case "audio":
                  return;
                case "text": {
                  if (!item.answerValues?.length) {
                    break;
                  }
                  const value21 = item.answerValues[0],
                    value22 = Array.isArray(value21)
                      ? value21[0].value
                      : typeof value21 === "string"
                        ? value21
                        : (value21?.answer ?? value21?.value ?? "");
                  if (!value22) {
                    break;
                  }
                  const HJAREO =
                    element2.querySelector("textarea") ||
                    element2.querySelector('input[type="text"], input:not([type])');
                  if (!HJAREO) {
                    break;
                  }
                  HJAREO.value = "";
                  HJAREO.dispatchEvent(
                    new Event("input", {
                      bubbles: true,
                    }),
                  );
                  await typeText(String(value22), HJAREO);
                  break;
                }
                default:
                  console.warn("" + config.BRAND_NAME + ": Unsupported answer type: " + item.type);
                  showModal(
                    "Internal Server Error",
                    "Question type not supported yet. Please submit a bug report.",
                  );
                  break;
              }
            } catch (error2) {
              if (arg1.customBackend) { flag = true; showModal("Answer Not Applied", formatRequestError(error2)); }
              const value18 =
                error2 instanceof Error
                  ? "" + error2.name + ": " + error2.message
                  : typeof error2 === "string"
                    ? error2
                    : JSON.stringify(error2);
              console.error(
                "" +
                  config.BRAND_NAME +
                  ": failed to apply answer for " +
                  item.questionId +
                  " (type=" +
                  item.type +
                  "), skipping: " +
                  value18,
              );
            }
          }
        }
      } catch (error2) {
        return console.error("Error getting answer for text question:", error2);
      }
      if (arg1.customBackend && currentGeneration !== generation) return;
      if (helper201(arg1, "autoSubmitFeature") && !flag) {
        const filtered = Array.from(
            document.querySelectorAll(".wnr-ccquestion-question-submit-container"),
          ).filter((item) => {
            return item.querySelector("button");
          }),
          value16 = Array.from(document.querySelectorAll("#nav-footer-bar button"))?.find((arg12) => {
            return arg12.innerText.toLowerCase().includes("submit");
          });
        if (filtered.length > 0) {
          for (const item of filtered) {
            await helper246(".wnr-ccquestion-question-submit-container button", "Submit");
            const buttonElement = item.querySelector("button");
            if (buttonElement) {
              const container = item.closest("[data-reference]"),
                value17 = container?.dataset.reference ?? null,
                value18 = value17
                  ? value15.find((item2) => {
                      return item2.questionId === value17;
                    })
                  : value15[0];
              for (let MEZaba = 0; MEZaba < 3; MEZaba++) {
                helper249(buttonElement);
                await helper205(1500);
                const value19 = Array.from(
                  document.querySelectorAll("button.wnr-basicButton-button"),
                ).find((item2) => {
                  return item2.innerText.trim() === "Try Again";
                });
                if (!value19 || !helper204(value19)) {
                  break;
                }
                if (!value18) {
                  break;
                }
                const value20 = container ?? item.parentElement;
                if (value18.type === "clozetext" || value18.type === "clozeformula") {
                  const items2 = Array.from(value20.querySelectorAll("textarea"));
                  for (let index2 = 0; index2 < items2.length; index2++) {
                    let value21 = Array.isArray(value18.answerValues[index2])
                      ? value18.answerValues[index2][0].value
                      : value18.answerValues[index2];
                    if (String(value21).includes("frac")) {
                      const value22 = String(value21).match(
                        new RegExp("\\\\frac\\{(.*?)\\}\\{(.*?)\\}", ""),
                      );
                      if (value22) {
                        value21 = "" + value22[1] + "/" + value22[2];
                      }
                    }
                    items2[index2].value = "";
                    items2[index2].dispatchEvent(
                      new Event("input", {
                        bubbles: true,
                      }),
                    );
                    await typeText(String(value21), items2[index2]);
                  }
                } else {
                  if (value18.type === "longtextV2") {
                    const lrnTexteditorEditableElement =
                      value20.querySelector(".lrn_texteditor_editable");
                    if (lrnTexteditorEditableElement) {
                      lrnTexteditorEditableElement.innerHTML = "";
                      const pElement = document.createElement("p");
                      pElement.textContent = value18.answerValues[0];
                      lrnTexteditorEditableElement.appendChild(pElement);
                      lrnTexteditorEditableElement.focus();
                      lrnTexteditorEditableElement.dispatchEvent(
                        new KeyboardEvent("keydown", {
                          key: " ",
                          code: "Space",
                          keyCode: 32,
                          which: 32,
                          bubbles: true,
                        }),
                      );
                      lrnTexteditorEditableElement.dispatchEvent(
                        new Event("input", {
                          bubbles: true,
                        }),
                      );
                    }
                  }
                }
                await helper246(".wnr-ccquestion-question-submit-container button", "Submit");
              }
            }
          }
          if (value16) {
            const handler = async () => {
              helper249(value16);
              if (helper259(value2)) {
                await waitForCondition(() => {
                  return Boolean(helper365());
                });
                const value17 = helper365();
                if (value17) {
                  setTimeout(() => {
                    return helper249(value17);
                  }, 500);
                }
              }
            };
            if (helper259(value2)) {
              if (helper201(arg1, "autoSubmitFeature")) {
                const value17 = helper253(value10);
                scheduleSubmit(arg1, value17, handler, value16);
              }
            } else {
              if (helper201(arg1, "autoAdvanceFeature") && !flag) {
                const value17 = value2.includes("Assignment") ? "assignment" : "ungraded";
                scheduleAdvance(arg1, handler, value17);
              }
            }
          }
        } else {
          if (value16) {
            await helper245("#nav-footer-bar button", "Submit").then(async (arg12) => {
              const handler = async () => {
                helper249(arg12);
                if (helper259(value2)) {
                  await waitForCondition(() => {
                    return Boolean(helper365());
                  });
                  const value17 = helper365();
                  if (value17) {
                    setTimeout(() => {
                      return helper249(value17);
                    }, 500);
                  }
                }
              };
              if (helper259(value2)) {
                if (helper201(arg1, "autoSubmitFeature")) {
                  const value17 = helper253(value10);
                  scheduleSubmit(arg1, value17, handler, null, true);
                }
              } else {
                if (helper201(arg1, "autoAdvanceFeature") && !flag) {
                  const value17 = value2.includes("Assignment") ? "assignment" : "ungraded";
                  scheduleAdvance(arg1, handler, value17);
                }
              }
            });
          }
        }
      }
      if (helper201(arg1, "autoAdvanceFeature") && !flag) {
        const value16 = Array.from(document.querySelectorAll("#nav-footer-bar button"))?.find(
          (arg12) => {
            return arg12.innerText.toLowerCase().includes("next");
          },
        );
        if (value16) {
          await helper245("#nav-footer-bar button", "Next").then((arg12) => {
            scheduleAdvance(arg1, () => {
              helper249(arg12);
            });
          });
        }
      }
    }
  };
  if (arg1.customBackend) return arg1.customBackend.listenActivities(listener);
  window.addEventListener("message", listener);
}
/* OXxEELL */
function helper369(arg1) {
  if (helper201(arg1, "autoProjectFeature")) {
    return;
  }
  if (document.location.href.includes("student.ex") && document.location.href.includes("enrollment")) {
    const FileUploaderElement = document.querySelector("#FileUploader"),
      value2 = SharedState.getInstance().get("isProjectAlreadyDetected");
    if (FileUploaderElement && !value2) {
      SharedState.getInstance().set("isProjectAlreadyDetected", true);
      return showModal("Project Detected", "A project has been detected, so auto advance has stopped.");
    } else {
      if (!FileUploaderElement) {
        SharedState.getInstance().set("isProjectAlreadyDetected", false);
      }
    }
  } else {
    if (document.location.href.includes("core.learn")) {
      const value2 = globalThis.frames[0]?.document?.querySelector("#fileUpload"),
        value3 = SharedState.getInstance().get("isProjectAlreadyDetected");
      if (value2 && !value3) {
        SharedState.getInstance().set("isProjectAlreadyDetected", true);
        return showModal(
          "Project Detected",
          "A project has been detected, so auto advance has stopped.",
        );
      } else {
        if (!value2) {
          SharedState.getInstance().set("isProjectAlreadyDetected", false);
        }
      }
    }
  }
}
const state370 = ["Build a Time Line"];
/* AS8sYZp */
function helper371() {
  const value2 = document.getElementById("activity-title")?.textContent?.trim();
  if (!value2) {
    if (SharedState.getInstance().get("isUnsupportedActivityAlreadyDetected")) {
      SharedState.getInstance().set("isUnsupportedActivityAlreadyDetected", false);
    }
    return;
  }
  const value3 = state370.find((item) => {
    return value2.includes(item);
  });
  if (!value3) {
    if (SharedState.getInstance().get("isUnsupportedActivityAlreadyDetected")) {
      SharedState.getInstance().set("isUnsupportedActivityAlreadyDetected", false);
    }
    return;
  }
  if (SharedState.getInstance().get("isUnsupportedActivityAlreadyDetected")) {
    return;
  }
  SharedState.getInstance().set("isUnsupportedActivityAlreadyDetected", true);
  showModal(
    "Unsupported Activity",
    "Nexus doesn't support \"" +
      value3 +
      '" activities yet. Please complete this one manually \u2014 auto advance has stopped.',
  );
}
/* dVibUc → D7z9nw */
async function generateNotes(arg1) {
  const value2 = SharedState.getInstance().get("isAutoNoting");
  if (value2) {
    return;
  }
  if (document.location.href.includes("core.learn")) {
    const notepadDisplayPaneElement = document.getElementById("notepad-display-pane");
    if (!notepadDisplayPaneElement) {
      return;
    }
    const trimmed = notepadDisplayPaneElement.innerText.trim(),
      value3 = new RegExp("\\S", "").test(trimmed);
    if (value3) {
      return;
    }
    SharedState.getInstance().set("isAutoNoting", true);
    try {
      const value4 = window?.initialization?.InitialActivityData?.NotesID;
      if (!value4) {
        return;
      }
      const value5 = await fetch(
        "https://core.learn.edgenuity.com/noteapi/api/ENotes?contextId=" + value4,
        {
          credentials: "omit",
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:147.0) Gecko/20100101 Firefox/147.0",
            Accept: "application/json, text/javascript, */*; q=0.01",
            "Accept-Language": "en-US,en;q=0.9",
            "Sec-Fetch-Dest": "empty",
            "Sec-Fetch-Mode": "cors",
            "Sec-Fetch-Site": "same-site",
            Pragma: "no-cache",
            "Cache-Control": "no-cache",
          },
          referrer: "https://" + window.location.hostname + "/",
          method: "GET",
          mode: "cors",
        },
      );
      if (!value5.ok) {
        return;
      }
      const data2 = await value5.json();
      if (data2.Notes.length > 0) {
        return;
      }
      const value6 = await fetch(
        "/contentengineapi/api/transcript/gettranscriptsbyactivityid?id=" +
          encodeURIComponent(window.initialization.InitialActivityData.TranscriptID) +
          "&_=" +
          Date.now(),
        {
          credentials: "include",
        },
      );
      if (!value6.ok) {
        return;
      }
      const data3 = await value6.json(),
        value7 = data3
          .flatMap((arg12) => {
            return arg12.TimeBlocks || [];
          })
          .map((item) => {
            return item.Text?.replace(new RegExp("\\s+", "g"), " ").trim();
          })
          .filter(Boolean)
          .join(" ");
      if (!value7) {
        return;
      }
      const value8 = await requestJson(arg1, "/api/write/notes", {
        transcript: value7,
      });
      await fetch("https://core.learn.edgenuity.com/noteapi/api/ENotes?contextId=" + value4, {
        credentials: "omit",
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:147.0) Gecko/20100101 Firefox/147.0",
          Accept: "application/json, text/javascript, */*; q=0.01",
          "Accept-Language": "en-US,en;q=0.9",
          "Sec-Fetch-Dest": "empty",
          "Sec-Fetch-Mode": "no-cors",
          "Sec-Fetch-Site": "same-site",
          "Content-Type": "application/json; charset=utf-8",
          Priority: "u=0",
          Pragma: "no-cache",
          "Cache-Control": "no-cache",
        },
        referrer: "https://" + window.location.hostname + "/",
        body: JSON.stringify([{Content:value8.text}]),
        method: "POST",
        mode: "cors",
      });
    } finally {
      SharedState.getInstance().set("isAutoNoting", false);
    }
  } else {
    if (document.location.href.includes("student.ex")) {
      return;
    }
  }
}
/* agGYTf3 → jMgn8Oy */
async function handleCourseMap() {
  if (!document.location.href.includes("coursemap")) {
    return;
  }
  const elements = document.querySelectorAll(".ReactModalPortal");
  elements.forEach((item) => {
    item.remove();
  });
}
/* bm7a1zH */
function detectConflicts() {
  const items2 = [],
    items3 = Array.from(document.styleSheets),
    value2 = items3.some((item) => {
      return item.href === "https://edgypro.net/style.css";
    });
  if (value2) {
    items2.push("EdgyPro");
  }
  const value3 = items3.some((item) => {
    return item.ownerNode && item.ownerNode.getAttribute("data-ascenly") !== null;
  });
  if (value3) {
    items2.push("Ascenly");
  }
  const NexusTemodalElement = document.querySelector("#NexusTemodal");
  if (NexusTemodalElement) {
    items2.push("Exodus");
  }
  return items2;
}
const state372 = 50,
  state373 = 10000,
  state374 = 5000,
  state375 = helper073("e91yGyJ", 5, 60) * 1000,
  state376 = [
    "autoAdvanceFeature",
    "autoSubmitFeature",
    "autoNotesFeature",
    "autoAssessmentFeature",
    "autoAssignmentFeature",
    "autoWriteFeature",
    "autoInstructionFeature",
    "autoProjectFeature",
    "skipLanguageFeature",
    "videoControlsFeature",
    "preventLogoutFeature",
    "censorPrivateInfoFeature",
    "discordLoggingFeature",
    "schedulerFeature",
  ],
  state377 = [
    "autoAdvanceMinDelay",
    "autoAdvanceMaxDelay",
    "autoAdvanceMinDelayTime",
    "autoAdvanceMaxDelayTime",
    "autoAdvanceMinDelay-default",
    "autoAdvanceMaxDelay-default",
    "autoAdvanceMinDelayTime-default",
    "autoAdvanceMaxDelayTime-default",
    "autoAdvanceMinDelay-assignment",
    "autoAdvanceMaxDelay-assignment",
    "autoAdvanceMinDelayTime-assignment",
    "autoAdvanceMaxDelayTime-assignment",
    "autoAdvanceShowTimer",
    "autoAdvanceSkipLocked",
    "autoAdvanceAssessmentsOnly",
    "autoSubmitMinDelay-quiz",
    "autoSubmitMaxDelay-quiz",
    "autoSubmitMinDelayTime-quiz",
    "autoSubmitMaxDelayTime-quiz",
    "autoSubmitMinDelay-test",
    "autoSubmitMaxDelay-test",
    "autoSubmitMinDelayTime-test",
    "autoSubmitMaxDelayTime-test",
    "autoSubmitMinDelay-exam",
    "autoSubmitMaxDelay-exam",
    "autoSubmitMinDelayTime-exam",
    "autoSubmitMaxDelayTime-exam",
    "autoAssessmentMinGradeRange",
    "autoAssessmentMaxGradeRange",
    "autoAssessmentGuessUnknown",
    "autoWriteAiMethod",
    "autoWriteOnlineContentMethod",
    "videoControlsSpeed",
    "videoControlsSkipper",
  ];
new Set(state377);
const state378 = (() => {
  try {
    let value2 = globalThis.sessionStorage.getItem("nexusInstanceId");
    if (!value2) {
      value2 = Array.from(crypto.getRandomValues(new Uint8Array(4)))
        .map((item) => {
          return item.toString(16).padStart(2, "0");
        })
        .join("");
      globalThis.sessionStorage.setItem("nexusInstanceId", value2);
    }
    return value2;
  } catch {
    return Math.random().toString(16).slice(2, 10);
  }
})();
let state379 = null,
  state380 = null,
  state381 = null,
  state382 = null,
  state383 = [],
  state384 = Date.now(),
  state385 = [],
  state386 = 0;
const state387 = [
  "acid",
  "aged",
  "also",
  "area",
  "army",
  "away",
  "baby",
  "back",
  "ball",
  "band",
  "bank",
  "base",
  "bath",
  "beam",
  "bear",
  "beat",
  "been",
  "bell",
  "best",
  "bird",
  "bite",
  "blow",
  "blue",
  "blur",
  "boat",
  "body",
  "bold",
  "bolt",
  "bond",
  "bone",
  "book",
  "boot",
  "born",
  "boss",
  "both",
  "bowl",
  "burn",
  "cafe",
  "cage",
  "cake",
  "call",
  "calm",
  "came",
  "camp",
  "cane",
  "cape",
  "card",
  "care",
  "cart",
  "case",
  "cash",
  "cast",
  "cave",
  "chat",
  "chip",
  "city",
  "clap",
  "clay",
  "clip",
  "club",
  "clue",
  "coal",
  "coat",
  "code",
  "coil",
  "cold",
  "come",
  "cook",
  "cool",
  "copy",
  "cord",
  "core",
  "corn",
  "cost",
  "cozy",
  "crew",
  "crop",
  "crow",
  "cube",
  "cure",
  "dare",
  "dark",
  "dart",
  "data",
  "date",
  "dawn",
  "days",
  "deal",
  "dear",
  "deck",
  "deep",
  "deed",
  "deer",
  "deft",
  "deny",
  "desk",
  "dial",
  "dice",
  "dime",
  "dirt",
  "dish",
  "disk",
  "dive",
  "dock",
  "does",
  "dome",
  "door",
  "dose",
  "dots",
  "dove",
  "down",
  "draw",
  "drip",
  "drop",
  "drum",
  "dual",
  "dull",
  "dump",
  "dust",
  "duty",
  "each",
  "earn",
  "ease",
  "east",
  "edge",
  "else",
  "emit",
  "epic",
  "even",
  "exam",
  "face",
  "fact",
  "fail",
  "fair",
  "fall",
  "fame",
  "farm",
  "fast",
  "fear",
  "feel",
  "feet",
  "fell",
  "felt",
  "file",
  "fill",
  "film",
  "find",
  "fire",
  "firm",
  "fish",
  "fist",
  "five",
  "flag",
  "flat",
  "flew",
  "flip",
  "flow",
  "foam",
  "fold",
  "folk",
  "font",
  "food",
  "foot",
  "fore",
  "fork",
  "form",
  "fort",
  "four",
  "free",
  "from",
  "fuel",
  "full",
  "fuse",
  "gain",
  "game",
  "gate",
  "gave",
  "gear",
  "glow",
  "glue",
  "goal",
  "gold",
  "golf",
  "gone",
  "good",
  "grab",
  "gray",
  "grew",
  "grid",
  "grip",
  "grow",
  "gulf",
  "guru",
  "gust",
  "guts",
  "hack",
  "half",
  "hall",
  "halt",
  "hand",
  "hang",
  "hard",
  "harm",
  "hash",
  "have",
  "hawk",
  "head",
  "heal",
  "heap",
  "heat",
  "heel",
  "held",
  "helm",
  "help",
  "herb",
  "here",
  "hero",
  "hide",
  "high",
  "hill",
  "hint",
  "hire",
  "hold",
  "hole",
  "home",
  "hook",
  "hope",
  "horn",
  "hose",
  "host",
  "hour",
  "huge",
  "hull",
  "hunt",
  "hurt",
  "icon",
  "idea",
  "idle",
  "inch",
  "into",
  "iris",
  "iron",
  "item",
  "jade",
  "jail",
  "jest",
  "join",
  "jump",
  "just",
  "keen",
  "keep",
  "kelp",
  "kind",
  "king",
  "knot",
  "know",
  "lamp",
  "land",
  "lane",
  "last",
  "late",
  "lawn",
  "lead",
  "lean",
  "leap",
  "left",
  "lens",
  "less",
  "lift",
  "like",
  "lime",
  "line",
  "link",
  "lion",
  "list",
  "live",
  "load",
  "loan",
  "lock",
  "loft",
  "loop",
  "lost",
  "loud",
  "love",
  "luck",
  "made",
  "mail",
  "main",
  "make",
  "mall",
  "mast",
  "math",
  "maze",
  "meal",
  "meet",
  "melt",
  "memo",
  "mesh",
  "mild",
  "milk",
  "mind",
  "mine",
  "mint",
  "miss",
  "mode",
  "mold",
  "moon",
  "more",
  "most",
  "move",
  "much",
  "mute",
  "nail",
  "name",
  "need",
  "nest",
  "news",
  "next",
  "nice",
  "nine",
  "node",
  "none",
  "noon",
  "norm",
  "note",
  "nova",
  "obey",
  "only",
  "open",
  "oval",
  "over",
  "pace",
  "pack",
  "page",
  "paid",
  "pain",
  "pair",
  "pale",
  "palm",
  "park",
  "part",
  "pass",
  "past",
  "path",
  "pave",
  "peak",
  "pick",
  "pile",
  "pine",
  "pink",
  "pipe",
  "plan",
  "play",
  "plot",
  "plow",
  "plug",
  "plus",
  "poem",
  "poet",
  "pole",
  "poll",
  "pond",
  "port",
  "pose",
  "post",
  "pour",
  "prey",
  "pull",
  "pump",
  "pure",
  "push",
  "rack",
  "rain",
  "rank",
  "rare",
  "rate",
  "read",
  "real",
  "reef",
  "reel",
  "rely",
  "rent",
  "rest",
  "rice",
  "rich",
  "ride",
  "ring",
  "riot",
  "rise",
  "road",
  "roam",
  "rock",
  "role",
  "roll",
  "roof",
  "room",
  "root",
  "rope",
  "rose",
  "ruby",
  "rule",
  "rush",
  "rust",
  "safe",
  "sage",
  "sail",
  "salt",
  "same",
  "sand",
  "save",
  "scan",
  "seal",
  "seam",
  "seed",
  "seek",
  "seem",
  "sell",
  "send",
  "shed",
  "ship",
  "shop",
  "shot",
  "show",
  "shut",
  "side",
  "sift",
  "sign",
  "silk",
  "silo",
  "site",
  "size",
  "skip",
  "slab",
  "slim",
  "slip",
  "slow",
  "snap",
  "snow",
  "soak",
  "soar",
  "sock",
  "soft",
  "soil",
  "sold",
  "sole",
  "some",
  "song",
  "sort",
  "soul",
  "soup",
  "span",
  "spin",
  "spot",
  "star",
  "stay",
  "stem",
  "step",
  "stop",
  "strap",
  "stub",
  "such",
  "suit",
  "surf",
  "swap",
  "swim",
  "sync",
  "tail",
  "take",
  "talk",
  "tall",
  "tape",
  "task",
  "team",
  "tear",
  "tell",
  "temp",
  "tent",
  "term",
  "text",
  "than",
  "that",
  "then",
  "they",
  "thin",
  "this",
  "tide",
  "tile",
  "time",
  "tiny",
  "tire",
  "told",
  "toll",
  "tomb",
  "tone",
  "tool",
  "tops",
  "torn",
  "toss",
  "tour",
  "town",
  "tree",
  "trek",
  "trim",
  "trio",
  "trip",
  "true",
  "tube",
  "tuck",
  "tune",
  "turf",
  "turn",
  "type",
  "unit",
  "upon",
  "used",
  "user",
  "vast",
  "very",
  "vest",
  "view",
  "vine",
  "visa",
  "void",
  "volt",
  "vote",
  "wade",
  "wake",
  "walk",
  "wall",
  "ward",
  "warm",
  "warp",
  "wash",
  "wave",
  "weak",
  "wear",
  "weld",
  "well",
  "went",
  "west",
  "when",
  "wide",
  "wild",
  "will",
  "wind",
  "wine",
  "wing",
  "wire",
  "wise",
  "with",
  "woke",
  "wolf",
  "wood",
  "word",
  "wore",
  "work",
  "wrap",
  "yard",
  "year",
  "zoom",
];
/* UbWpGMJ */
function helper388() {
  const value2 = new Uint16Array(6);
  crypto.getRandomValues(value2);
  return Array.from(value2).map((item) => {
    return state387[item % state387.length];
  });
}
/* hcZAeZW → hd8bSd */
async function helper389(arg1) {
  const value2 = arg1
      .map((item) => {
        return item.toLowerCase().trim();
      })
      .join(" "),
    value3 = new TextEncoder().encode(value2),
    value4 = await crypto.subtle.digest("SHA-256", value3);
  return crypto.subtle.importKey(
    "raw",
    value4,
    {
      name: "AES-GCM",
      length: 256,
    },
    false,
    ["encrypt", "decrypt"],
  );
}
/* j6lq_dt → NGcesH */
async function helper390(arg1, arg2) {
  const value2 = crypto.getRandomValues(new Uint8Array(12)),
    value3 = new TextEncoder().encode(arg2),
    value4 = await crypto.subtle.encrypt(
      {
        name: "AES-GCM",
        iv: value2,
      },
      arg1,
      value3,
    ),
    bytes = new Uint8Array(12 + value4.byteLength);
  bytes.set(value2, 0);
  bytes.set(new Uint8Array(value4), 12);
  return btoa(String.fromCharCode(...bytes));
}
/* OxK6BKn → zvRxyC */
async function helper391(arg1, arg2) {
  const items2 = Uint8Array.from(atob(arg2), (arg12) => {
      return arg12.charCodeAt(0);
    }),
    value2 = await crypto.subtle.decrypt(
      {
        name: "AES-GCM",
        iv: items2.slice(0, 12),
      },
      arg1,
      items2.slice(12),
    );
  return new TextDecoder().decode(value2);
}
/* HxGzp4W */
function helper392(arg1) {
  const value2 = arg1.GM_getValue("dashboardMnemonic", "");
  if (value2) {
    const parts = value2.split(" ");
    if (parts.length === 6) {
      return parts;
    }
  }
  const value3 = helper388();
  arg1.GM_setValue("dashboardMnemonic", value3.join(" "));
  return value3;
}
/* tx4rvP */
function helper393(arg1) {
  const value2 = helper388();
  arg1.GM_setValue("dashboardMnemonic", value2.join(" "));
  state381 = null;
  return value2;
}
/* cgMA_I */
function helper394(arg1, arg2) {
  if (arg1 === "activity_started") {
    return;
  }
  state383.unshift({
    event: arg1,
    activityName: arg2.activity_name || helper397() || undefined,
    score: arg2.score,
    className: helper395() ?? undefined,
    timestamp: Date.now(),
  });
  if (state383.length > state372) {
    state383.length = state372;
  }
  state382?.GM_setValue("dashboardLogBuffer", JSON.stringify(state383));
  if (state382) {
    pushDashboard(state382, state382.baseURL);
  }
}
/* GhCrOl */
function helper395() {
  const href2 = window.location.href;
  if (href2.includes("core.learn")) {
    const value2 = window.initialization?.InitialLaunchData;
    if (value2?.CourseName) {
      return value2.CourseName;
    }
  }
  if (href2.includes("student.edgenuity.com") || href2.includes("student.ex.edgenuity.com")) {
    const value2 = [
      ...href2.matchAll(
        new RegExp("([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})", "gi"),
      ),
    ].map((item) => {
      return item[1];
    });
    if (value2.length > 0 && state385.length > 0) {
      for (const item of value2) {
        const value3 = state385.find((item2) => {
          return (
            item2.id === item ||
            item2.enrollmentId === item ||
            item2.Id === item ||
            item2.EnrollmentId === item
          );
        });
        if (value3) {
          const value4 =
            value3.name ??
            value3.courseName ??
            value3.CourseName ??
            value3.Name ??
            value3.title ??
            value3.courseTitle ??
            null;
          if (value4) {
            return value4;
          }
        }
      }
    }
    return null;
  }
  return null;
}
/* ZCAmQ1X */
function helper396() {
  const href2 = window.location.href;
  if (state385.length === 0) {
    return null;
  }
  if (href2.includes("student.edgenuity.com") || href2.includes("student.ex.edgenuity.com")) {
    const value2 = [
      ...href2.matchAll(
        new RegExp("([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})", "gi"),
      ),
    ].map((item) => {
      return item[1];
    });
    for (const item of value2) {
      const value3 = state385.find((item2) => {
        return (
          item2.id === item ||
          item2.enrollmentId === item ||
          item2.Id === item ||
          item2.EnrollmentId === item
        );
      });
      if (value3) {
        return value3;
      }
    }
  }
  if (href2.includes("core.learn")) {
    const value2 = window.initialization?.InitialLaunchData?.CourseName;
    if (value2) {
      const lowercase = value2.toLowerCase(),
        value3 = state385.find((item) => {
          const value4 =
            item.name ??
            item.courseName ??
            item.CourseName ??
            item.Name ??
            item.title ??
            item.courseTitle;
          return value4 && String(value4).toLowerCase() === lowercase;
        });
      if (value3) {
        return value3;
      }
    }
  }
  return null;
}
/* wOwcfTP */
function helper397() {
  if (window.location.href.includes("core.learn")) {
    const value3 = window.initialization?.InitialActivityData,
      value4 = window.initialization?.InitialLaunchData;
    return value3?.ActivityName?.trim() || value4?.ActivityName?.trim() || null;
  }
  const value2 = document.getElementById("activity-title")?.textContent?.trim() || null;
  if (value2) {
    state380 = value2;
  }
  return value2 ?? state380;
}
/* YR1wlBR */
function helper398() {
  const lookup = new Map();
  for (const item of state383) {
    if (!item.className) {
      continue;
    }
    if (!lookup.has(item.className)) {
      lookup.set(item.className, []);
    }
    lookup.get(item.className).push(item);
  }
  return Array.from(lookup.entries()).map(([arg1, arg2]) => {
    const filtered = arg2.filter((item) => {
        return !!item.activityName;
      }),
      filtered2 = filtered
        .filter((item) => {
          return item.score != null;
        })
        .map((item) => {
          return parseInt(item.score, 10);
        })
        .filter((item) => {
          return !isNaN(item);
        });
    return {
      name: arg1,
      completedActivities: filtered.length,
      averageScore:
        filtered2.length > 0
          ? Math.round(
              filtered2.reduce((arg12, arg22) => {
                return arg12 + arg22;
              }, 0) / filtered2.length,
            )
          : null,
      activities: arg2
        .filter((item) => {
          return !!item.activityName;
        })
        .map((item) => {
          return {
            name: item.activityName,
            score: item.score ?? null,
            timestamp: item.timestamp,
            event: item.event,
          };
        }),
    };
  });
}
/* uXFRCiY */
function helper399(arg1) {
  const value2 = Boolean(arg1.GM_getValue("schedulerFeature", false)),
    value3 = SharedState.getInstance().get("schedulerLastReason"),
    value4 = value2 && value3 != null && value3 !== undefined,
    value5 = (() => {
      try {
        const parsed = JSON.parse(arg1.GM_getValue("schedulerDailyData", "{}")),
          value7 = new Date().toDateString();
        return parsed.date === value7 ? (parsed.count ?? 0) : 0;
      } catch {
        return 0;
      }
    })(),
    value6 = Boolean(arg1.GM_getValue("schedulerTimeWindowEnabled", false));
  return {
    enabled: value2,
    pausing: value4,
    pauseReason: typeof value3 === "string" ? value3 : null,
    breakUntil: (() => {
      const value7 = SharedState.getInstance().get("schedulerBreakUntil");
      return value7 && value7 > 0 ? Math.floor(value7 / 1000) : null;
    })(),
    sessionCount: SharedState.getInstance().get("schedulerSessionCount") || 0,
    dailyCount: value5,
    startTime: value6 ? arg1.GM_getValue("schedulerStartTime", "09:00") : null,
    endTime: value6 ? arg1.GM_getValue("schedulerEndTime", "15:00") : null,
    sessionLimit: parseInt(arg1.GM_getValue("schedulerSessionLimit", "0"), 10) || 0,
    dailyLimit: parseInt(arg1.GM_getValue("schedulerDailyLimit", "0"), 10) || 0,
  };
}
/* lTt8jTW */
function helper400(arg1) {
  try {
    const value2 = arg1.split(".")[1];
    if (!value2) {
      return null;
    }
    const value3 = value2.replace(new RegExp("-", "g"), "+").replace(new RegExp("_", "g"), "/"),
      value4 = value3 + "=".repeat((4 - (value3.length % 4)) % 4);
    return JSON.parse(atob(value4));
  } catch {
    return null;
  }
}
/* PeMSVj7 */
function helper401(name) {
  const cookie = document.cookie.split("; ").find(value => value.startsWith(name + "="));
  if (!cookie) return null;
  return cookie.slice(cookie.indexOf("=") + 1) || null;
}
/* R_wYzyk */
function helper402() {
  const value2 = helper401("access_token") ?? helper401("EdgeToken");
  if (value2) {
    const value3 = helper400(value2),
      value4 = value3?.Realm;
    if (value4) {
      return String(value4);
    }
  }
  try {
    const value3 = window.initialization?.InitialLaunchData,
      value4 = value3?.NavigationURL ?? value3?.LMSAPIBasePath ?? "",
      value5 = value4.match(new RegExp("\\/\\/r(\\d+)\\.core\\.learn", ""))?.[1];
    if (value5) {
      return value5;
    }
  } catch {}
  try {
    const value3 = helper401("TokenData");
    if (value3) {
      const value4 = JSON.parse(decodeURIComponent(value3))?.Realm;
      if (value4) {
        return String(value4);
      }
    }
  } catch {}
  return null;
}
/* aOvNGy → MqRNr1 */
async function helper403() {
  if (state385.length > 0 && Date.now() - state386 < state375) {
    return state385;
  }
  const value2 = await fetchEnrollments();
  if (value2.length > 0) {
    state385 = value2;
    state386 = Date.now();
  }
  return state385;
}
/* ixNXwO4 → UBprfR */
async function fetchEnrollments() {
  try {
    let value2 = edgenuityId();
    const value3 = helper402();
    if (!value3) {
      return [];
    }
    const value4 = String(value3).padStart(2, "0"),
      value5 =
        "https://r" + value4 + ".core.learn.edgenuity.com/lmsapi/sle/api/enrollments/user/" + value2,
      value6 = state382?.GM_xmlhttpRequest;
    if (!value6) {
      return [];
    }
    return await new Promise((resolve2) => {
      value6({
        method: "GET",
        url: value5,
        headers: {
          Accept: "application/json, text/plain, */*",
          "Cache-Control": "no-cache",
        },
        onload: (response) => {
          try {
            const parsed = JSON.parse(response.responseText),
              value7 = Array.isArray(parsed) ? parsed : (parsed?.data ?? parsed?.enrollments ?? []);
            resolve2(value7);
          } catch {
            resolve2([]);
          }
        },
        onerror: () => {
          return resolve2([]);
        },
      });
    });
  } catch {
    return [];
  }
}
/* UuZVca */
function helper404(arg1, arg2, arg3) {
  return new Promise((resolve2, reject) => {
    arg1.GM_xmlhttpRequest({
      method: "POST",
      url: arg2,
      headers: {
        "Content-Type": "application/json",
      },
      data: JSON.stringify(arg3),
      onload: () => {
        return resolve2();
      },
      onerror: reject,
    });
  });
}
/* YoUtVka */
function helper405(arg1, arg2) {
  return new Promise((resolve2, reject) => {
    arg1.GM_xmlhttpRequest({
      method: "GET",
      url: arg2,
      headers: {
        Accept: "application/json, text/plain, */*",
        "Cache-Control": "no-cache",
      },
      onload: (response) => {
        try {
          resolve2(JSON.parse(response.responseText));
        } catch {
          reject(new Error("Invalid JSON"));
        }
      },
      onerror: reject,
    });
  });
}
/* jN9Suj → KK_R1B */
async function pushDashboard(arg1, arg2) {
  if (arg1.customBackend) return;
  if (!state379 || !state381) {
    return;
  }
  const value2 = SharedState.getInstance().get("nexusPaused") ?? false,
    value3 = helper399(arg1),
    value4 = await helper403(),
    options2 = {};
  for (const item of state376) options2[item] = Boolean(arg1.GM_getValue(item, false));
  const options3 = {};
  for (const item of state377) {
    const value8 = arg1.GM_getValue(item, undefined);
    if (value8 !== undefined) {
      options3[item] = value8;
    }
  }
  const value5 = helper395(),
    value6 = helper397(),
    href2 = window.location.href,
    value7 = href2.includes("core.learn")
      ? "core.learn"
      : href2.includes("student.ex")
        ? "student.ex"
        : href2.includes("student.edgenuity")
          ? "student.edgenuity"
          : "unknown",
    options4 = {
      instanceId: state378,
      status: value2 || value3.pausing ? "paused" : "running",
      platform: value7,
      currentClass: value5,
      currentActivity: value6,
      classes: helper398(),
      logs: state383,
      updatedAt: Math.floor(Date.now() / 1000),
      sessionStartedAt: Math.floor(state384 / 1000),
      scheduler: value3,
      enrollments: value4,
      features: options2,
      settings: options3,
    };
  try {
    const value8 = await helper390(state381, JSON.stringify(options4));
    await helper404(arg1, "" + arg2 + "/api/dashboard/push", {
      userId: state379,
      instanceId: state378,
      ciphertext: value8,
    });
  } catch {}
}
/* N26H8Yk → Y5XTXd */
async function pollDashboard(arg1, arg2) {
  if (arg1.customBackend) return;
  if (!state379 || !state381) {
    return null;
  }
  try {
    const value2 = await helper405(
      arg1,
      "" +
        arg2 +
        "/api/dashboard/command/poll?userId=" +
        encodeURIComponent(state379) +
        "&instanceId=" +
        encodeURIComponent(state378),
    );
    if (!value2?.ciphertext) {
      return null;
    }
    const value3 = await helper391(state381, value2.ciphertext),
      value4 = ["pause", "resume", "stop", "reload", "clear_logs"].includes(value3);
    if (value4) {
      return value3;
    }
    return null;
  } catch {
    return null;
  }
}
/* phbWWG → w1F0oX */
async function helper406() {
  const items2 = [0, 500, 1000, 2000, 5000, 10000, 20000];
  for (const item of items2) {
    if (item > 0) {
      await new Promise((resolve2) => {
        return setTimeout(resolve2, item);
      });
    }
    try {
      const value2 = await edgenuityId();
      if (value2) {
        return value2;
      }
    } catch {}
  }
  return null;
}
/* EQFJ5R */
function helper407(arg1, arg2) {
  if (arg1.customBackend) return;
  if (!arg1.GM_getValue("dashboardRelayFeature", false)) {
    return;
  }
  state384 = Date.now();
  state382 = arg1;
  try {
    const value4 = arg1.GM_getValue("dashboardLogBuffer", "[]"),
      parsed = JSON.parse(value4);
    if (Array.isArray(parsed)) {
      state383 = parsed;
    }
  } catch {}
  const value2 = helper392(arg1);
  SharedState.getInstance().set("onDiscordEvent", helper394);
  SharedState.getInstance().set("dashboardGetClassName", () => {
    return helper395();
  });
  SharedState.getInstance().set("dashboardGetActivityName", () => {
    return helper397();
  });
  SharedState.getInstance().set("dashboardGetEnrollment", () => {
    return helper396();
  });
  const value3 = arg1.baseURL;
  Promise.all([
    helper389(value2).then((arg12) => {
      state381 = arg12;
    }),
    helper406().then((arg12) => {
      state379 = arg12;
    }),
  ]).then(() => {
    if (state379 && state381) {
      pushDashboard(arg1, value3);
    }
  });
  setInterval(() => {
    pushDashboard(arg1, value3);
  }, state373);
  setInterval(async () => {
    const value4 = await pollDashboard(arg1, value3);
    if (!value4) {
      return;
    }
    value4 === "clear_logs"
      ? ((state383 = []), arg1.GM_setValue("dashboardLogBuffer", "[]"), pushDashboard(arg1, value3))
      : arg2(value4);
  }, state374);
}
/* hC4ztw */
function helper408(arg1) {
  return arg1 && arg1.__esModule && Object.prototype.hasOwnProperty.call(arg1, "default")
    ? arg1.default
    : arg1;
}
state015 = {};
state016 = void 0;
state017 = void 0;
/* C7CkDm */
function helper409() {
  const options2 = {
    get FuwAOD3() {
      return state017;
    },
    set FuwAOD3(arg1) {
      state017 = arg1;
    },
    get X7J2734() {
      return state016;
    },
    set X7J2734(arg1) {
      state016 = arg1;
    },
    tv2iPJ(...args) {
      return (function (callFrame, ...args2) {
        [[], args2[19]] = callFrame;
        return typeof Promise === "function" && Promise.prototype && Promise.prototype.then;
      })([...args]);
    },
  };
  if (state017) {
    return state016;
  }
  state017 = 1;
  state016 = function (...args) {
    var options3 = {};
    return options2.tv2iPJ(args, options3);
  };
  return state016;
}
state018 = {};
state019 = {};
state020 = void 0;
/* Ei267h */
function helper410() {
  const options2 = {
    get ka1NbP() {
      return state020;
    },
    set ka1NbP(arg1) {
      state020 = arg1;
    },
    get ZyctRbJ() {
      return state019;
    },
    set ZyctRbJ(arg1) {
      state019 = arg1;
    },
    h0bOOR(...args) {
      return helper188(...args);
    },
    oKk_BI(...args) {
      return (function (callFrame, ...args2) {
        [[args2[204]], args2[1]] = callFrame;
        if (!args2[204]) {
          throw new Error('"version" cannot be null or undefined');
        }
        if (args2[204] < 1 || args2[204] > 40) {
          throw new Error('"version" should be in range from 1 to 40');
        }
        return args2[204] * 4 + 17;
      })([...args]);
    },
    LteqZT(...args) {
      return (function (callFrame) {
        var [[IZbVtKR], _HepyC] = callFrame;
        return _HepyC.Pi1FDlp[IZbVtKR];
      })([...args]);
    },
    qxxvJFu(...args) {
      return (function (callFrame) {
        var [[IZbVtKR], _HepyC] = callFrame;
        let count2 = 0;
        while (IZbVtKR !== 0) {
          count2++;
          IZbVtKR >>>= 1;
        }
        return count2;
      })([...args]);
    },
    uN2t6fS(...args) {
      return (function (callFrame, ...args2) {
        [[args2[206]], args2[1]] = callFrame;
        if (typeof args2[206] !== "function") {
          throw new Error('"toSJISFunc" is not a valid function.');
        }
        args2[1].IjVHtH = args2[206];
      })([...args]);
    },
    qNYsVj(...args) {
      return (function (callFrame) {
        var [[], IZbVtKR] = callFrame;
        return IZbVtKR.EcpOFW !== "undefined";
      })([...args]);
    },
    jEf3SA(...args) {
      return (function (callFrame) {
        var [[IZbVtKR], _HepyC] = callFrame;
        return _HepyC.L6AHM0(IZbVtKR);
      })([...args]);
    },
  };
  if (state020) {
    return state019;
  }
  state020 = 1;
  let value2;
  const items2 = [
    0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346, 404, 466, 532, 581, 655, 733, 815, 901, 991, 1085,
    1156, 1258, 1364, 1474, 1588, 1706, 1828, 1921, 2051, 2185, 2323, 2465, 2611, 2761, 2876, 3034, 3196,
    3362, 3532, 3706,
  ];
  state019.getSymbolSize = helper188(function _HepyC(...args) {
    var options3 = {};
    return options2.oKk_BI(args, options3);
  });
  state019.getSymbolTotalCodewords = helper188(function _HepyC(...args) {
    var options3 = {
      get Pi1FDlp() {
        return items2;
      },
    };
    return options2.LteqZT(args, options3);
  });
  state019.getBCHDigit = helper188(function (...args) {
    var options3 = {};
    return options2.qxxvJFu(args, options3);
  });
  state019.setToSJISFunction = helper188(function B1rCHkx(...args) {
    var options3 = {
      get IjVHtH() {
        return value2;
      },
      set IjVHtH(arg1) {
        value2 = arg1;
      },
    };
    return options2.uN2t6fS(args, options3);
  });
  state019.isKanjiModeEnabled = function (...args) {
    var options3 = {
      get EcpOFW() {
        return typeof value2;
      },
    };
    return options2.qNYsVj(args, options3);
  };
  state019.toSJIS = helper188(function B1rCHkx(...args) {
    var options3 = {
      L6AHM0(...args2) {
        return value2(...args2);
      },
    };
    return options2.jEf3SA(args, options3);
  });
  return state019;
}
state021 = {};
state022 = void 0;
/* tZEHZV */
function helper411() {
  const options2 = {
    get i9rAgl() {
      return state022;
    },
    set i9rAgl(arg1) {
      state022 = arg1;
    },
    get fKE5rJ() {
      return state021;
    },
    uJOH1h(...args) {
      return helper188(...args);
    },
    rgB5uXT(...args) {
      return (function (callFrame, ...args2) {
        [[args2[-165]], args2[1]] = callFrame;
        if (typeof args2[-165] !== "string") {
          throw new Error("Param is not a string");
        }
        const lowercase = args2[-165].toLowerCase();
        switch (lowercase) {
          case "l":
          case "low":
            return args2[1].TXpkiVV.L;
          case "m":
          case "medium":
            return args2[1].TXpkiVV.M;
          case "q":
          case "quartile":
            return args2[1].TXpkiVV.Q;
          case "h":
          case "high":
            return args2[1].TXpkiVV.H;
          default:
            throw new Error("Unknown EC Level: " + args2[-165]);
        }
      })([...args]);
    },
    ZBkCthf(...args) {
      return (function (callFrame) {
        var [[IZbVtKR], _HepyC] = callFrame;
        return IZbVtKR && typeof IZbVtKR.bit !== "undefined" && IZbVtKR.bit >= 0 && IZbVtKR.bit < 4;
      })([...args]);
    },
    xdhFzrz(...args) {
      return (function (callFrame, ...args2) {
        [[args2.a, args2[1]], args2[226]] = callFrame;
        if (args2[226].ZEUKUT.isValid(args2.a)) {
          return args2.a;
        }
        try {
          return args2[226].IzGW_R7(args2.a);
        } catch (error2) {
          return args2[1];
        }
      })([...args]);
    },
    UIjonx2(...args) {
      return (function (callFrame, ...args2) {
        [[args2.a], args2.b] = callFrame;
        args2.b._GFlpF(_HepyC);
        args2.a.L = {
          bit: 1,
        };
        args2.a.M = {
          bit: 0,
        };
        args2.a.Q = {
          bit: 3,
        };
        args2.a.H = {
          bit: 2,
        };
        function _HepyC(...args3) {
          var options3 = {
            get TXpkiVV() {
              return args2.a;
            },
          };
          return args2.b.wjK_Z50(args3, options3);
        }
        args2.a.isValid = args2.b._GFlpF(function _HepyC(...args3) {
          var options3 = {};
          return args2.b.OJu9ti(args3, options3);
        });
        args2.a.from = args2.b._GFlpF(function B1rCHkx(...args3) {
          var options3 = {
            get ZEUKUT() {
              return args2.a;
            },
            IzGW_R7(...args4) {
              return _HepyC(...args4);
            },
          };
          return args2.b.eFCqZL(args3, options3);
        }, 2);
      })([...args]);
    },
  };
  if (state022) {
    return state021;
  }
  state022 = 1;
  helper188(function (...args) {
    var options3 = {
      _GFlpF(...args2) {
        return helper188(...args2);
      },
      wjK_Z50(...args2) {
        return options2.rgB5uXT(...args2);
      },
      OJu9ti(...args2) {
        return options2.ZBkCthf(...args2);
      },
      eFCqZL(...args2) {
        return options2.xdhFzrz(...args2);
      },
    };
    return options2.UIjonx2(args, options3);
  })(state021);
  return state021;
}
state023 = void 0;
state024 = void 0;
/* kp4hUY */
function helper412() {
  if (state024) {
    return state023;
  }
  state024 = 1;
  function _HepyC() {
    this.buffer = [];
    this.length = 0;
  }
  _HepyC.prototype = {
    get: function (arg1) {
      const value2 = Math.floor(arg1 / 8);
      return ((this.buffer[value2] >>> (7 - (arg1 % 8))) & 1) === 1;
    },
    put: function (arg1, arg2) {
      for (let index2 = 0; index2 < arg2; index2++)
        this.putBit(((arg1 >>> (arg2 - index2 - 1)) & 1) === 1);
    },
    getLengthInBits: function () {
      return this.length;
    },
    putBit: function (arg1) {
      const value2 = Math.floor(this.length / 8);
      if (this.buffer.length <= value2) {
        this.buffer.push(0);
      }
      if (arg1) {
        this.buffer[value2] |= 128 >>> (this.length % 8);
      }
      this.length++;
    },
  };
  state023 = _HepyC;
  return state023;
}
state025 = void 0;
state026 = void 0;
/* _j11yeL */
function helper413() {
  if (state026) {
    return state025;
  }
  state026 = 1;
  function _HepyC(arg1) {
    if (!arg1 || arg1 < 1) {
      throw new Error("BitMatrix size must be defined and greater than 0");
    }
    this.size = arg1;
    this.data = new Uint8Array(arg1 * arg1);
    this.reservedBit = new Uint8Array(arg1 * arg1);
  }
  _HepyC.prototype.set = function (arg1, arg2, arg3, arg4) {
    const value2 = arg1 * this.size + arg2;
    this.data[value2] = arg3;
    if (arg4) {
      this.reservedBit[value2] = true;
    }
  };
  _HepyC.prototype.get = function (arg1, arg2) {
    return this.data[arg1 * this.size + arg2];
  };
  _HepyC.prototype.xor = function (arg1, arg2, arg3) {
    this.data[arg1 * this.size + arg2] ^= arg3;
  };
  _HepyC.prototype.isReserved = function (arg1, arg2) {
    return this.reservedBit[arg1 * this.size + arg2];
  };
  state025 = _HepyC;
  return state025;
}
state027 = {};
state028 = void 0;
/* p7iX2BC */
function helper414() {
  const options2 = {
    get cmuv1l() {
      return state028;
    },
    set cmuv1l(arg1) {
      state028 = arg1;
    },
    get RjuK_Ko() {
      return state027;
    },
    nRJa_zY(...args) {
      return helper188(...args);
    },
    wezWYOW(...args) {
      return helper410(...args);
    },
    LJZBy5(...args) {
      return (function (callFrame) {
        var [[IZbVtKR], _HepyC] = callFrame;
        if (IZbVtKR === 1) {
          return [];
        }
        const value2 = Math.floor(IZbVtKR / 7) + 2,
          value3 = _HepyC.ru7UmQG(IZbVtKR),
          value4 = value3 === 145 ? 26 : Math.ceil((value3 - 13) / (2 * value2 - 2)) * 2,
          items2 = [value3 - 7];
        for (let index2 = 1; index2 < value2 - 1; index2++) items2[index2] = items2[index2 - 1] - value4;
        items2.push(6);
        return items2.reverse();
      })([...args]);
    },
    oO6TpC(...args) {
      return (function (callFrame, ...args2) {
        [[args2.b], args2[-196]] = callFrame;
        const items2 = [],
          value2 = args2[-196].S5K9R5.getRowColCoords(args2.b),
          length2 = value2.length;
        for (let index2 = 0; index2 < length2; index2++)
          for (let index3 = 0; index3 < length2; index3++) {
            if (
              (index2 === 0 && index3 === 0) ||
              (index2 === 0 && index3 === length2 - 1) ||
              (index2 === length2 - 1 && index3 === 0)
            ) {
              continue;
            }
            items2.push([value2[index2], value2[index3]]);
          }
        return items2;
      })([...args]);
    },
    JGLlFZ(...args) {
      return (function (callFrame) {
        var [[IZbVtKR], _HepyC] = callFrame;
        const value2 = _HepyC.YkAPGoS().getSymbolSize;
        IZbVtKR.getRowColCoords = _HepyC.VfqT5Rd(function IZbVtKR(...args2) {
          var options3 = {
            ru7UmQG(...args3) {
              return value2(...args3);
            },
          };
          return _HepyC.yJl38X(args2, options3);
        });
        IZbVtKR.getPositions = _HepyC.VfqT5Rd(function B1rCHkx(...args2) {
          var options3 = {
            get S5K9R5() {
              return IZbVtKR;
            },
          };
          return _HepyC.dir2Znx(args2, options3);
        });
      })([...args]);
    },
  };
  if (state028) {
    return state027;
  }
  state028 = 1;
  helper188(function (...args) {
    var options3 = {
      YkAPGoS(...args2) {
        return helper410(...args2);
      },
      VfqT5Rd(...args2) {
        return helper188(...args2);
      },
      yJl38X(...args2) {
        return options2.LJZBy5(...args2);
      },
      dir2Znx(...args2) {
        return options2.oO6TpC(...args2);
      },
    };
    return options2.JGLlFZ(args, options3);
  })(state027);
  return state027;
}
state029 = {};
state030 = void 0;
/* jx7iFZy */
function helper415() {
  const options2 = {
    get BLg74A() {
      return state030;
    },
    set BLg74A(arg1) {
      state030 = arg1;
    },
    get T0bdi22() {
      return state029;
    },
    set T0bdi22(arg1) {
      state029 = arg1;
    },
    Mv37pyk(...args) {
      return helper410(...args);
    },
    G83I55k(...args) {
      return helper188(...args);
    },
    PVWJq5I(...args) {
      return (function (callFrame) {
        var [[IZbVtKR], _HepyC] = callFrame;
        const value3 = _HepyC.zIFQxyN(IZbVtKR);
        return [
          [0, 0],
          [value3 - _HepyC.MuM2fL3, 0],
          [0, value3 - _HepyC.MuM2fL3],
        ];
      })([...args]);
    },
  };
  if (state030) {
    return state029;
  }
  state030 = 1;
  const value2 = helper410().getSymbolSize,
    count2 = 7;
  state029.getPositions = helper188(function pmc1q5(...args) {
    var options3 = {
      get MuM2fL3() {
        return count2;
      },
      zIFQxyN(...args2) {
        return value2(...args2);
      },
    };
    return options2.PVWJq5I(args, options3);
  });
  return state029;
}
state031 = {};
state032 = void 0;
/* O2k1d8u */
function helper416() {
  const options2 = {
    get MsilMQy() {
      return state032;
    },
    set MsilMQy(arg1) {
      state032 = arg1;
    },
    get L4jdxxh() {
      return state031;
    },
    EzVkGBx(...args) {
      return helper188(...args);
    },
    BBKreq(...args) {
      return (function (callFrame, ...args2) {
        [[args2.a], args2[1]] = callFrame;
        return args2.a != null && args2.a !== "" && !isNaN(args2.a) && args2.a >= 0 && args2.a <= 7;
      })([...args]);
    },
    Lt3cW_(...args) {
      return (function (callFrame, ...args2) {
        [[args2[-233]], args2[1]] = callFrame;
        return args2[1].a6bT8p.isValid(args2[-233]) ? parseInt(args2[-233], 10) : undefined;
      })([...args]);
    },
    Jp94b6(...args) {
      return (function (callFrame, ...args2) {
        [[args2[74]], args2[163]] = callFrame;
        const value2 = args2[74].size;
        args2[25] = 0;
        args2[3] = 0;
        args2[4] = 0;
        args2[-207] = null;
        args2.i = null;
        for (let index2 = 0; index2 < value2; index2++) {
          args2[3] = args2[4] = 0;
          args2[-207] = args2.i = null;
          for (let index3 = 0; index3 < value2; index3++) {
            let value3 = args2[74].get(index2, index3);
            if (value3 === args2[-207]) {
              args2[3]++;
            } else {
              if (args2[3] >= 5) {
                args2[25] += args2[163].Wfx3RHc + (args2[3] - 5);
              }
              args2[-207] = value3;
              args2[3] = 1;
            }
            value3 = args2[74].get(index3, index2);
            if (value3 === args2.i) {
              args2[4]++;
            } else {
              if (args2[4] >= 5) {
                args2[25] += args2[163].Wfx3RHc + (args2[4] - 5);
              }
              args2.i = value3;
              args2[4] = 1;
            }
          }
          if (args2[3] >= 5) {
            args2[25] += args2[163].Wfx3RHc + (args2[3] - 5);
          }
          if (args2[4] >= 5) {
            args2[25] += args2[163].Wfx3RHc + (args2[4] - 5);
          }
        }
        return args2[25];
      })([...args]);
    },
    Sn9cO59(...args) {
      return (function (callFrame, ...args2) {
        [[args2.a], args2.b] = callFrame;
        const value2 = args2.a.size;
        args2.c = 0;
        for (let index2 = 0; index2 < value2 - 1; index2++)
          for (let index3 = 0; index3 < value2 - 1; index3++) {
            const value3 =
              args2.a.get(index2, index3) +
              args2.a.get(index2, index3 + 1) +
              args2.a.get(index2 + 1, index3) +
              args2.a.get(index2 + 1, index3 + 1);
            if (value3 === 4 || value3 === 0) {
              args2.c++;
            }
          }
        return args2.c * args2.b.h6dPLg;
      })([...args]);
    },
    C5J_dGu(...args) {
      return (function (callFrame) {
        var [[IZbVtKR], _HepyC] = callFrame;
        const value2 = IZbVtKR.size;
        let count2 = 0,
          count3 = 0,
          count4 = 0;
        for (let index2 = 0; index2 < value2; index2++) {
          count3 = count4 = 0;
          for (let index3 = 0; index3 < value2; index3++) {
            count3 = ((count3 << 1) & 2047) | IZbVtKR.get(index2, index3);
            if (index3 >= 10 && (count3 === 1488 || count3 === 93)) {
              count2++;
            }
            count4 = ((count4 << 1) & 2047) | IZbVtKR.get(index3, index2);
            if (index3 >= 10 && (count4 === 1488 || count4 === 93)) {
              count2++;
            }
          }
        }
        return count2 * _HepyC.gNAV2Zf;
      })([...args]);
    },
    M4E2d1(...args) {
      return (function (callFrame, ...args2) {
        [[args2.a], args2.b] = callFrame;
        args2[-109] = 0;
        const length2 = args2.a.data.length;
        for (let index2 = 0; index2 < length2; index2++) args2[-109] += args2.a.data[index2];
        const value2 = Math.abs(Math.ceil((args2[-109] * 100) / length2 / 5) - 10);
        return value2 * args2.b.Xrul6i;
      })([...args]);
    },
    jUfwdG(...args) {
      return (function (callFrame) {
        var [[IZbVtKR, _HepyC, B1rCHkx], pmc1q5] = callFrame;
        switch (IZbVtKR) {
          case pmc1q5.dJ2ZWjH.Patterns.PATTERN000:
            return (_HepyC + B1rCHkx) % 2 === 0;
          case pmc1q5.dJ2ZWjH.Patterns.PATTERN001:
            return _HepyC % 2 === 0;
          case pmc1q5.dJ2ZWjH.Patterns.PATTERN010:
            return B1rCHkx % 3 === 0;
          case pmc1q5.dJ2ZWjH.Patterns.PATTERN011:
            return (_HepyC + B1rCHkx) % 3 === 0;
          case pmc1q5.dJ2ZWjH.Patterns.PATTERN100:
            return (Math.floor(_HepyC / 2) + Math.floor(B1rCHkx / 3)) % 2 === 0;
          case pmc1q5.dJ2ZWjH.Patterns.PATTERN101:
            return ((_HepyC * B1rCHkx) % 2) + ((_HepyC * B1rCHkx) % 3) === 0;
          case pmc1q5.dJ2ZWjH.Patterns.PATTERN110:
            return (((_HepyC * B1rCHkx) % 2) + ((_HepyC * B1rCHkx) % 3)) % 2 === 0;
          case pmc1q5.dJ2ZWjH.Patterns.PATTERN111:
            return (((_HepyC * B1rCHkx) % 3) + ((_HepyC + B1rCHkx) % 2)) % 2 === 0;
          default:
            throw new Error("bad maskPattern:" + IZbVtKR);
        }
      })([...args]);
    },
    xdbQrc(...args) {
      return (function (callFrame, ...args2) {
        [[args2[1], args2[161]], args2[2]] = callFrame;
        const value2 = args2[161].size;
        for (let index2 = 0; index2 < value2; index2++)
          for (let index3 = 0; index3 < value2; index3++) {
            if (args2[161].isReserved(index3, index2)) {
              continue;
            }
            args2[161].xor(index3, index2, args2[2].qmfi0k(args2[1], index3, index2));
          }
      })([...args]);
    },
    PmZAzo6(...args) {
      return (function (callFrame) {
        var [[IZbVtKR, _HepyC], B1rCHkx] = callFrame;
        const length2 = Object.keys(B1rCHkx.FVbDYo6.Patterns).length;
        let count2 = 0,
          value2 = 1 / 0;
        for (let index2 = 0; index2 < length2; index2++) {
          _HepyC(index2);
          B1rCHkx.FVbDYo6.applyMask(index2, IZbVtKR);
          const value3 =
            B1rCHkx.FVbDYo6.getPenaltyN1(IZbVtKR) +
            B1rCHkx.FVbDYo6.getPenaltyN2(IZbVtKR) +
            B1rCHkx.FVbDYo6.getPenaltyN3(IZbVtKR) +
            B1rCHkx.FVbDYo6.getPenaltyN4(IZbVtKR);
          B1rCHkx.FVbDYo6.applyMask(index2, IZbVtKR);
          if (value3 < value2) {
            value2 = value3;
            count2 = index2;
          }
        }
        return count2;
      })([...args]);
    },
    kERiIL1(...args) {
      return (function (callFrame, arg1) {
        if (!arg1) {
          arg1 = function (...args2) {
            var options3 = {
              get dJ2ZWjH() {
                return _HepyC;
              },
            };
            return B1rCHkx.jXmeP1(args2, options3);
          };
        }
        var [[_HepyC], B1rCHkx] = callFrame;
        B1rCHkx.fQIJai(arg1, 3);
        _HepyC.Patterns = {
          PATTERN000: 0,
          PATTERN001: 1,
          PATTERN010: 2,
          PATTERN011: 3,
          PATTERN100: 4,
          PATTERN101: 5,
          PATTERN110: 6,
          PATTERN111: 7,
        };
        let count2 = 3,
          count3 = 3,
          count4 = 40,
          count5 = 10;
        _HepyC.isValid = B1rCHkx.fQIJai(function IZbVtKR(...args2) {
          var options3 = {};
          return B1rCHkx.nK3uNh(args2, options3);
        });
        _HepyC.from = B1rCHkx.fQIJai(function IZbVtKR(...args2) {
          var options3 = {
            get a6bT8p() {
              return _HepyC;
            },
          };
          return B1rCHkx.GrfbpE(args2, options3);
        });
        _HepyC.getPenaltyN1 = B1rCHkx.fQIJai(function IZbVtKR(...args2) {
          var options3 = {
            get Wfx3RHc() {
              return count2;
            },
          };
          return B1rCHkx.NgWjJS(args2, options3);
        });
        _HepyC.getPenaltyN2 = B1rCHkx.fQIJai(function IZbVtKR(...args2) {
          var options3 = {
            get h6dPLg() {
              return count3;
            },
          };
          return B1rCHkx.ObeyJf(args2, options3);
        });
        _HepyC.getPenaltyN3 = B1rCHkx.fQIJai(function IZbVtKR(...args2) {
          var options3 = {
            get gNAV2Zf() {
              return count4;
            },
          };
          return B1rCHkx.q4cwDE(args2, options3);
        });
        _HepyC.getPenaltyN4 = B1rCHkx.fQIJai(function IZbVtKR(...args2) {
          var options3 = {
            get Xrul6i() {
              return count5;
            },
          };
          return B1rCHkx.Dc7U9e(args2, options3);
        });
        _HepyC.applyMask = B1rCHkx.fQIJai(function _HepyC(...args2) {
          var options3 = {
            qmfi0k(...args3) {
              return arg1(...args3);
            },
          };
          return B1rCHkx.pdPi40(args2, options3);
        }, 2);
        _HepyC.getBestMask = B1rCHkx.fQIJai(function IZbVtKR(...args2) {
          var options3 = {
            get FVbDYo6() {
              return _HepyC;
            },
          };
          return B1rCHkx._iewjKQ(args2, options3);
        }, 2);
      })([...args]);
    },
  };
  if (state032) {
    return state031;
  }
  state032 = 1;
  helper188(function (...args) {
    var options3 = {
      fQIJai(...args2) {
        return helper188(...args2);
      },
      nK3uNh(...args2) {
        return options2.BBKreq(...args2);
      },
      GrfbpE(...args2) {
        return options2.Lt3cW_(...args2);
      },
      NgWjJS(...args2) {
        return options2.Jp94b6(...args2);
      },
      ObeyJf(...args2) {
        return options2.Sn9cO59(...args2);
      },
      q4cwDE(...args2) {
        return options2.C5J_dGu(...args2);
      },
      Dc7U9e(...args2) {
        return options2.M4E2d1(...args2);
      },
      jXmeP1(...args2) {
        return options2.jUfwdG(...args2);
      },
      pdPi40(...args2) {
        return options2.xdbQrc(...args2);
      },
      _iewjKQ(...args2) {
        return options2.PmZAzo6(...args2);
      },
    };
    return options2.kERiIL1(args, options3);
  })(state031);
  return state031;
}
state033 = {};
state034 = void 0;
/* B1c2UNI */
function helper417() {
  const options2 = {
    get KWZL97() {
      return state034;
    },
    set KWZL97(arg1) {
      state034 = arg1;
    },
    get kZRYb1h() {
      return state033;
    },
    set kZRYb1h(arg1) {
      state033 = arg1;
    },
    SPFgFZ(...args) {
      return helper411(...args);
    },
    nrVVvX(...args) {
      return helper188(...args);
    },
    GKgu7Fm(...args) {
      return (function (callFrame) {
        var [[IZbVtKR, _HepyC], B1rCHkx] = callFrame;
        switch (_HepyC) {
          case B1rCHkx.ai4ohW.L:
            return B1rCHkx.MxRsFo[(IZbVtKR - 1) * 4 + 0];
          case B1rCHkx.ai4ohW.M:
            return B1rCHkx.MxRsFo[(IZbVtKR - 1) * 4 + 1];
          case B1rCHkx.ai4ohW.Q:
            return B1rCHkx.MxRsFo[(IZbVtKR - 1) * 4 + 2];
          case B1rCHkx.ai4ohW.H:
            return B1rCHkx.MxRsFo[(IZbVtKR - 1) * 4 + 3];
          default:
            return undefined;
        }
      })([...args]);
    },
    fBPrzI(...args) {
      return (function (callFrame, ...args2) {
        [[args2.a, args2.b], args2.c] = callFrame;
        switch (args2.b) {
          case args2.c.jYn8B6.L:
            return args2.c.K07F2q[(args2.a - 1) * 4 + 0];
          case args2.c.jYn8B6.M:
            return args2.c.K07F2q[(args2.a - 1) * 4 + 1];
          case args2.c.jYn8B6.Q:
            return args2.c.K07F2q[(args2.a - 1) * 4 + 2];
          case args2.c.jYn8B6.H:
            return args2.c.K07F2q[(args2.a - 1) * 4 + 3];
          default:
            return undefined;
        }
      })([...args]);
    },
  };
  if (state034) {
    return state033;
  }
  state034 = 1;
  const value2 = helper411(),
    items2 = [
      1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 1, 2, 2, 4, 1, 2, 4, 4, 2, 4, 4, 4, 2, 4, 6, 5, 2, 4, 6, 6, 2,
      5, 8, 8, 4, 5, 8, 8, 4, 5, 8, 11, 4, 8, 10, 11, 4, 9, 12, 16, 4, 9, 16, 16, 6, 10, 12, 18, 6, 10,
      17, 16, 6, 11, 16, 19, 6, 13, 18, 21, 7, 14, 21, 25, 8, 16, 20, 25, 8, 17, 23, 25, 9, 17, 23, 34,
      9, 18, 25, 30, 10, 20, 27, 32, 12, 21, 29, 35, 12, 23, 34, 37, 12, 25, 34, 40, 13, 26, 35, 42, 14,
      28, 38, 45, 15, 29, 40, 48, 16, 31, 43, 51, 17, 33, 45, 54, 18, 35, 48, 57, 19, 37, 51, 60, 19, 38,
      53, 63, 20, 40, 56, 66, 21, 43, 59, 70, 22, 45, 62, 74, 24, 47, 65, 77, 25, 49, 68, 81,
    ],
    items3 = [
      7, 10, 13, 17, 10, 16, 22, 28, 15, 26, 36, 44, 20, 36, 52, 64, 26, 48, 72, 88, 36, 64, 96, 112, 40,
      72, 108, 130, 48, 88, 132, 156, 60, 110, 160, 192, 72, 130, 192, 224, 80, 150, 224, 264, 96, 176,
      260, 308, 104, 198, 288, 352, 120, 216, 320, 384, 132, 240, 360, 432, 144, 280, 408, 480, 168, 308,
      448, 532, 180, 338, 504, 588, 196, 364, 546, 650, 224, 416, 600, 700, 224, 442, 644, 750, 252, 476,
      690, 816, 270, 504, 750, 900, 300, 560, 810, 960, 312, 588, 870, 1050, 336, 644, 952, 1110, 360,
      700, 1020, 1200, 390, 728, 1050, 1260, 420, 784, 1140, 1350, 450, 812, 1200, 1440, 480, 868, 1290,
      1530, 510, 924, 1350, 1620, 540, 980, 1440, 1710, 570, 1036, 1530, 1800, 570, 1064, 1590, 1890,
      600, 1120, 1680, 1980, 630, 1204, 1770, 2100, 660, 1260, 1860, 2220, 720, 1316, 1950, 2310, 750,
      1372, 2040, 2430,
    ];
  state033.getBlocksCount = helper188(function pmc1q5(...args) {
    var options3 = {
      get ai4ohW() {
        return value2;
      },
      get MxRsFo() {
        return items2;
      },
    };
    return options2.GKgu7Fm(args, options3);
  }, 2);
  state033.getTotalCodewordsCount = helper188(function B1rCHkx(...args) {
    var options3 = {
      get jYn8B6() {
        return value2;
      },
      get K07F2q() {
        return items3;
      },
    };
    return options2.fBPrzI(args, options3);
  }, 2);
  return state033;
}
state035 = {};
state036 = {};
state037 = void 0;
/* dzXPP9t */
function helper418() {
  const options2 = {
    get XBsZhl() {
      return state037;
    },
    set XBsZhl(arg1) {
      state037 = arg1;
    },
    get Q2BMvlI() {
      return state036;
    },
    set Q2BMvlI(arg1) {
      state036 = arg1;
    },
    wm8lczQ(...args) {
      return (function (callFrame, ...args2) {
        [[], args2.a] = callFrame;
        args2[1] = 1;
        for (let index2 = 0; index2 < 255; index2++) {
          args2.a.CaEE2Q[index2] = args2[1];
          args2.a.xXCNWrK[args2[1]] = index2;
          args2[1] <<= 1;
          if (args2[1] & 256) {
            args2[1] ^= 285;
          }
        }
        for (let index2 = 255; index2 < 512; index2++)
          args2.a.CaEE2Q[index2] = args2.a.CaEE2Q[index2 - 255];
      })([...args]);
    },
    XAI0KB(...args) {
      return helper188(...args);
    },
    Sxjf_9f(...args) {
      return (function (callFrame, ...args2) {
        [[args2[126]], args2[1]] = callFrame;
        if (args2[126] < 1) {
          throw new Error("log(" + args2[126] + ")");
        }
        return args2[1].wpLhhLr[args2[126]];
      })([...args]);
    },
    e2ejfHv(...args) {
      return (function (callFrame, ...args2) {
        [[args2.b], args2[1]] = callFrame;
        return args2[1].eNWz6M[args2.b];
      })([...args]);
    },
    Q_a4nmG(...args) {
      return (function (callFrame) {
        var [[IZbVtKR, _HepyC], B1rCHkx] = callFrame;
        if (IZbVtKR === 0 || _HepyC === 0) {
          return 0;
        }
        return B1rCHkx.aQcGV7[B1rCHkx.Euc4WOX[IZbVtKR] + B1rCHkx.Euc4WOX[_HepyC]];
      })([...args]);
    },
  };
  if (state037) {
    return state036;
  }
  state037 = 1;
  let bytes = new Uint8Array(512),
    bytes2 = new Uint8Array(256);
  (function pmc1q5(...args) {
    var options3 = {
      get CaEE2Q() {
        return bytes;
      },
      set CaEE2Q(arg1) {
        bytes = arg1;
      },
      get xXCNWrK() {
        return bytes2;
      },
      set xXCNWrK(arg1) {
        bytes2 = arg1;
      },
    };
    return options2.wm8lczQ(args, options3);
  })();
  state036.log = helper188(function _HepyC(...args) {
    var options3 = {
      get wpLhhLr() {
        return bytes2;
      },
    };
    return options2.Sxjf_9f(args, options3);
  });
  state036.exp = helper188(function B1rCHkx(...args) {
    var options3 = {
      get eNWz6M() {
        return bytes;
      },
    };
    return options2.e2ejfHv(args, options3);
  });
  state036.mul = helper188(function pmc1q5(...args) {
    var options3 = {
      get aQcGV7() {
        return bytes;
      },
      get Euc4WOX() {
        return bytes2;
      },
    };
    return options2.Q_a4nmG(args, options3);
  }, 2);
  return state036;
}
state038 = void 0;
/* jWGROSH */
function helper419() {
  const options2 = {
    get nhn4YzT() {
      return state038;
    },
    set nhn4YzT(arg1) {
      state038 = arg1;
    },
    get L4HGvec() {
      return state035;
    },
    tCUXKXM(...args) {
      return helper188(...args);
    },
    oqoQbK(...args) {
      return helper418(...args);
    },
    xj17qW(...args) {
      return (function (callFrame) {
        var [[IZbVtKR, _HepyC], B1rCHkx] = callFrame;
        const bytes = new Uint8Array(IZbVtKR.length + _HepyC.length - 1);
        for (let index2 = 0; index2 < IZbVtKR.length; index2++)
          for (let index3 = 0; index3 < _HepyC.length; index3++)
            bytes[index2 + index3] ^= B1rCHkx.RWVUcJ.mul(IZbVtKR[index2], _HepyC[index3]);
        return bytes;
      })([...args]);
    },
    elhDDc(...args) {
      return (function (callFrame, ...args2) {
        [[args2.a, args2[242]], args2[-114]] = callFrame;
        args2[3] = new Uint8Array(args2.a);
        while (args2[3].length - args2[242].length >= 0) {
          const value2 = args2[3][0];
          for (let index2 = 0; index2 < args2[242].length; index2++)
            args2[3][index2] ^= args2[-114].q2QoiR3.mul(args2[242][index2], value2);
          let count2 = 0;
          while (count2 < args2[3].length && args2[3][count2] === 0) count2++;
          args2[3] = args2[3].slice(count2);
        }
        return args2[3];
      })([...args]);
    },
    iAnE6B(...args) {
      return (function (callFrame) {
        var [[IZbVtKR], _HepyC] = callFrame;
        let bytes = new Uint8Array([1]);
        for (let index2 = 0; index2 < IZbVtKR; index2++)
          bytes = _HepyC.v6zRqw.mul(bytes, new Uint8Array([1, _HepyC.qQRMT7f.exp(index2)]));
        return bytes;
      })([...args]);
    },
    eWbzxS(...args) {
      return (function (callFrame, ...args2) {
        [[args2.b], args2.c] = callFrame;
        const value2 = args2.c.Z4jJOS();
        args2.b.mul = args2.c.fj_9d4(function B1rCHkx(...args3) {
          var options3 = {
            get RWVUcJ() {
              return value2;
            },
          };
          return args2.c.icjVTe(args3, options3);
        }, 2);
        args2.b.mod = args2.c.fj_9d4(function B1rCHkx(...args3) {
          var options3 = {
            get q2QoiR3() {
              return value2;
            },
          };
          return args2.c.QQiFml(args3, options3);
        }, 2);
        args2.b.generateECPolynomial = args2.c.fj_9d4(function B1rCHkx(...args3) {
          var options3 = {
            get v6zRqw() {
              return args2.b;
            },
            get qQRMT7f() {
              return value2;
            },
          };
          return args2.c.QUJesW(args3, options3);
        });
      })([...args]);
    },
  };
  if (state038) {
    return state035;
  }
  state038 = 1;
  helper188(function (...args) {
    var options3 = {
      Z4jJOS(...args2) {
        return helper418(...args2);
      },
      fj_9d4(...args2) {
        return helper188(...args2);
      },
      icjVTe(...args2) {
        return options2.xj17qW(...args2);
      },
      QQiFml(...args2) {
        return options2.elhDDc(...args2);
      },
      QUJesW(...args2) {
        return options2.iAnE6B(...args2);
      },
    };
    return options2.eWbzxS(args, options3);
  })(state035);
  return state035;
}
state039 = void 0;
state040 = void 0;
/* jX0DV1J */
function helper420() {
  if (state040) {
    return state039;
  }
  state040 = 1;
  const value2 = helper419();
  function B1rCHkx(arg1) {
    this.genPoly = undefined;
    this.degree = arg1;
    if (this.degree) {
      this.initialize(this.degree);
    }
  }
  B1rCHkx.prototype.initialize = function IZbVtKR(arg1) {
    this.degree = arg1;
    this.genPoly = value2.generateECPolynomial(this.degree);
  };
  B1rCHkx.prototype.encode = function IZbVtKR(arg1) {
    if (!this.genPoly) {
      throw new Error("Encoder not initialized");
    }
    const bytes = new Uint8Array(arg1.length + this.degree);
    bytes.set(arg1);
    const value3 = value2.mod(bytes, this.genPoly),
      value4 = this.degree - value3.length;
    if (value4 > 0) {
      const bytes2 = new Uint8Array(this.degree);
      bytes2.set(value3, value4);
      return bytes2;
    }
    return value3;
  };
  state039 = B1rCHkx;
  return state039;
}
state041 = {};
state042 = {};
state043 = {};
state044 = void 0;
/* Se4vuu */
function helper421() {
  const options2 = {
    get Ye5S5Q() {
      return state044;
    },
    set Ye5S5Q(arg1) {
      state044 = arg1;
    },
    get ZZE4Eie() {
      return state043;
    },
    set ZZE4Eie(arg1) {
      state043 = arg1;
    },
    R4caGL2(...args) {
      return helper188(...args);
    },
    a_rDcmN(...args) {
      return (function (callFrame) {
        var [[IZbVtKR], _HepyC] = callFrame;
        return !isNaN(IZbVtKR) && IZbVtKR >= 1 && IZbVtKR <= 40;
      })([...args]);
    },
  };
  if (state044) {
    return state043;
  }
  state044 = 1;
  state043.isValid = helper188(function _HepyC(...args) {
    var options3 = {};
    return options2.a_rDcmN(args, options3);
  });
  return state043;
}
state045 = {};
state046 = void 0;
/* Hi9xRN */
function helper422() {
  const options2 = {
    get NlYrZw() {
      return state046;
    },
    set NlYrZw(arg1) {
      state046 = arg1;
    },
    get ZRCOQRQ() {
      return state045;
    },
    set ZRCOQRQ(arg1) {
      state045 = arg1;
    },
    ZfAEKcZ(...args) {
      return helper188(...args);
    },
    BfKRMrK(...args) {
      return (function (callFrame, ...args2) {
        [[args2[-10]], args2[1]] = callFrame;
        return args2[1].lehtqlb.test(args2[-10]);
      })([...args]);
    },
    Kg3Xv4(...args) {
      return (function (callFrame) {
        var [[IZbVtKR], _HepyC] = callFrame;
        return _HepyC.ikWUrwS.test(IZbVtKR);
      })([...args]);
    },
    f16rUUK(...args) {
      return (function (callFrame, ...args2) {
        [[args2.b], args2.c] = callFrame;
        return args2.c.Hd323Va.test(args2.b);
      })([...args]);
    },
  };
  if (state046) {
    return state045;
  }
  state046 = 1;
  const value2 = "[0-9]+",
    value3 = "[A-Z $%*+\\-./:]+";
  let value4 =
    "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
  value4 = value4.replace(new RegExp("u", "g"), "\\u");
  const value5 = "(?:(?![A-Z0-9 $%*+\\-./:]|" + value4 + ")(?:.|[\r\n]))+";
  state045.KANJI = new RegExp(value4, "g");
  state045.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
  state045.BYTE = new RegExp(value5, "g");
  state045.NUMERIC = new RegExp(value2, "g");
  state045.ALPHANUMERIC = new RegExp(value3, "g");
  const pattern = new RegExp("^" + value4 + "$"),
    pattern2 = new RegExp("^" + value2 + "$"),
    pattern3 = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
  state045.testKanji = helper188(function _HepyC(...args) {
    var options3 = {
      get lehtqlb() {
        return pattern;
      },
    };
    return options2.BfKRMrK(args, options3);
  });
  state045.testNumeric = helper188(function _HepyC(...args) {
    var options3 = {
      get ikWUrwS() {
        return pattern2;
      },
    };
    return options2.Kg3Xv4(args, options3);
  });
  state045.testAlphanumeric = helper188(function _HepyC(...args) {
    var options3 = {
      get Hd323Va() {
        return pattern3;
      },
    };
    return options2.f16rUUK(args, options3);
  });
  return state045;
}
state047 = void 0;
/* Cbp_wc */
function helper423() {
  const options2 = {
    get EVAygT() {
      return state047;
    },
    set EVAygT(arg1) {
      state047 = arg1;
    },
    get klZq6S5() {
      return state042;
    },
    QLLlF9(...args) {
      return helper188(...args);
    },
    NTGBhSv(...args) {
      return helper421(...args);
    },
    vNjYEB(...args) {
      return helper422(...args);
    },
    b1TZe_(...args) {
      return (function (callFrame, ...args2) {
        [[args2[33], args2.b], args2[-128]] = callFrame;
        if (!args2[33].ccBits) {
          throw new Error("Invalid mode: " + args2[33]);
        }
        if (!args2[-128].DTvJc6.isValid(args2.b)) {
          throw new Error("Invalid version: " + args2.b);
        }
        if (args2.b >= 1 && args2.b < 10) {
          return args2[33].ccBits[0];
        } else {
          if (args2.b < 27) {
            return args2[33].ccBits[1];
          }
        }
        return args2[33].ccBits[2];
      })([...args]);
    },
    NRSpME0(...args) {
      return (function (callFrame) {
        var [[IZbVtKR], _HepyC] = callFrame;
        return _HepyC.j4HQTZ.testNumeric(IZbVtKR)
          ? _HepyC.z4dHOGq.NUMERIC
          : _HepyC.j4HQTZ.testAlphanumeric(IZbVtKR)
            ? _HepyC.z4dHOGq.ALPHANUMERIC
            : _HepyC.j4HQTZ.testKanji(IZbVtKR)
              ? _HepyC.z4dHOGq.KANJI
              : _HepyC.z4dHOGq.BYTE;
      })([...args]);
    },
    p0F2rVl(...args) {
      return (function (callFrame, ...args2) {
        [[args2[112]], args2.b] = callFrame;
        if (args2[112] && args2[112].id) {
          return args2[112].id;
        }
        throw new Error("Invalid mode");
      })([...args]);
    },
    WKi4SY(...args) {
      return (function (callFrame, ...args2) {
        [[args2.c], args2.d] = callFrame;
        return args2.c && args2.c.bit && args2.c.ccBits;
      })([...args]);
    },
    yTVPvBy(...args) {
      return (function (callFrame) {
        var [[IZbVtKR], _HepyC] = callFrame;
        if (typeof IZbVtKR !== "string") {
          throw new Error("Param is not a string");
        }
        const lowercase = IZbVtKR.toLowerCase();
        switch (lowercase) {
          case "numeric":
            return _HepyC.nhPZYiJ.NUMERIC;
          case "alphanumeric":
            return _HepyC.nhPZYiJ.ALPHANUMERIC;
          case "kanji":
            return _HepyC.nhPZYiJ.KANJI;
          case "byte":
            return _HepyC.nhPZYiJ.BYTE;
          default:
            throw new Error("Unknown mode: " + IZbVtKR);
        }
      })([...args]);
    },
    bQGRnO(...args) {
      return (function (callFrame) {
        var [[IZbVtKR, _HepyC], B1rCHkx] = callFrame;
        if (B1rCHkx.ocHX9B.isValid(IZbVtKR)) {
          return IZbVtKR;
        }
        try {
          return B1rCHkx.v6AgDh(IZbVtKR);
        } catch (error2) {
          return _HepyC;
        }
      })([...args]);
    },
    yGpYKid(...args) {
      return (function (callFrame, arg1) {
        if (!arg1) {
          arg1 = function (...args2) {
            var options3 = {
              get nhPZYiJ() {
                return _HepyC;
              },
            };
            return B1rCHkx.sfcIA14(args2, options3);
          };
        }
        var [[_HepyC], B1rCHkx] = callFrame;
        B1rCHkx.wxFJGSy(arg1);
        const value2 = B1rCHkx.LjrnR3E(),
          value3 = B1rCHkx.uc0YPkz();
        _HepyC.NUMERIC = {
          id: "Numeric",
          bit: 1 << 0,
          ccBits: [10, 12, 14],
        };
        _HepyC.ALPHANUMERIC = {
          id: "Alphanumeric",
          bit: 1 << 1,
          ccBits: [9, 11, 13],
        };
        _HepyC.BYTE = {
          id: "Byte",
          bit: 1 << 2,
          ccBits: [8, 16, 16],
        };
        _HepyC.KANJI = {
          id: "Kanji",
          bit: 1 << 3,
          ccBits: [8, 10, 12],
        };
        _HepyC.MIXED = {
          bit: -1,
        };
        _HepyC.getCharCountIndicator = B1rCHkx.wxFJGSy(function IZbVtKR(...args2) {
          var options3 = {
            get DTvJc6() {
              return value2;
            },
          };
          return B1rCHkx.HgKaiMo(args2, options3);
        }, 2);
        _HepyC.getBestModeForData = B1rCHkx.wxFJGSy(function IZbVtKR(...args2) {
          var options3 = {
            get j4HQTZ() {
              return value3;
            },
            get z4dHOGq() {
              return _HepyC;
            },
          };
          return B1rCHkx.rlRZtwG(args2, options3);
        });
        _HepyC.toString = B1rCHkx.wxFJGSy(function IZbVtKR(...args2) {
          var options3 = {};
          return B1rCHkx.RLyLIrC(args2, options3);
        });
        _HepyC.isValid = B1rCHkx.wxFJGSy(function IZbVtKR(...args2) {
          var options3 = {};
          return B1rCHkx.F8x6Tk(args2, options3);
        });
        _HepyC.from = B1rCHkx.wxFJGSy(function pmc1q5(...args2) {
          var options3 = {
            get ocHX9B() {
              return _HepyC;
            },
            v6AgDh(...args3) {
              return arg1(...args3);
            },
          };
          return B1rCHkx.zWwQuq4(args2, options3);
        }, 2);
      })([...args]);
    },
  };
  if (state047) {
    return state042;
  }
  state047 = 1;
  helper188(function (...args) {
    var options3 = {
      wxFJGSy(...args2) {
        return helper188(...args2);
      },
      LjrnR3E(...args2) {
        return helper421(...args2);
      },
      uc0YPkz(...args2) {
        return helper422(...args2);
      },
      HgKaiMo(...args2) {
        return options2.b1TZe_(...args2);
      },
      rlRZtwG(...args2) {
        return options2.NRSpME0(...args2);
      },
      RLyLIrC(...args2) {
        return options2.p0F2rVl(...args2);
      },
      F8x6Tk(...args2) {
        return options2.WKi4SY(...args2);
      },
      sfcIA14(...args2) {
        return options2.yTVPvBy(...args2);
      },
      zWwQuq4(...args2) {
        return options2.bQGRnO(...args2);
      },
    };
    return options2.yGpYKid(args, options3);
  })(state042);
  return state042;
}
state048 = void 0;
/* e2h4Gl */
function helper424() {
  const options2 = {
    get nB5e9Q() {
      return state048;
    },
    set nB5e9Q(arg1) {
      state048 = arg1;
    },
    get pW5plGU() {
      return state041;
    },
    snPUIr(...args) {
      return helper188(...args);
    },
    kZPLDZ(...args) {
      return helper410(...args);
    },
    vhCbM3(...args) {
      return helper417(...args);
    },
    dZW_eQ(...args) {
      return helper411(...args);
    },
    WdC2k5(...args) {
      return helper423(...args);
    },
    KWLyX_(...args) {
      return helper421(...args);
    },
    wjNbv3f(...args) {
      return (function (callFrame, ...args2) {
        [[args2[-213], args2.c, args2.d], args2[237]] = callFrame;
        for (let index2 = 1; index2 <= 40; index2++)
          if (args2.c <= args2[237].iZgEoT.getCapacity(index2, args2.d, args2[-213])) {
            return index2;
          }
        return undefined;
      })([...args]);
    },
    SKAqsh(...args) {
      return (function (callFrame, ...args2) {
        [[args2.a, args2[47]], args2[-155]] = callFrame;
        return args2[-155].mWdT25h.getCharCountIndicator(args2.a, args2[47]) + 4;
      })([...args]);
    },
    jQimU7S(...args) {
      return (function (callFrame) {
        var [[IZbVtKR], _HepyC] = callFrame;
        const value2 = _HepyC.KRRjQUB(IZbVtKR.mode, _HepyC.s6LXfx);
        _HepyC.qvlaXL += value2 + IZbVtKR.getBitsLength();
      })([...args]);
    },
    lAuCRjm(...args) {
      return (function (callFrame, ...args2) {
        [[args2[-192], args2.d], args2.e] = callFrame;
        args2.f = 0;
        args2[-192].forEach(
          args2.e.kUnI7BU(function (...args3) {
            var options3 = {
              get s6LXfx() {
                return args2.d;
              },
              get qvlaXL() {
                return args2.f;
              },
              set qvlaXL(arg1) {
                args2.f = arg1;
              },
              KRRjQUB(...args4) {
                return args2.e.VQCJxff(...args4);
              },
            };
            return args2.e.kQnVdZ(args3, options3);
          }),
        );
        return args2.f;
      })([...args]);
    },
    uNM_xQT(...args) {
      return (function (callFrame) {
        var [[IZbVtKR, _HepyC], B1rCHkx] = callFrame;
        for (let index2 = 1; index2 <= 40; index2++) {
          const value2 = B1rCHkx.Xgzdag(IZbVtKR, index2);
          if (value2 <= B1rCHkx.xlZAVY.getCapacity(index2, _HepyC, B1rCHkx.y20O2n.MIXED)) {
            return index2;
          }
        }
        return undefined;
      })([...args]);
    },
    y2Kk6m(...args) {
      return (function (callFrame) {
        var [[IZbVtKR, _HepyC], B1rCHkx] = callFrame;
        if (B1rCHkx.XTMBvYo.isValid(IZbVtKR)) {
          return parseInt(IZbVtKR, 10);
        }
        return _HepyC;
      })([...args]);
    },
    yXwVbk(...args) {
      return (function (callFrame) {
        var [[IZbVtKR, _HepyC, B1rCHkx], pmc1q5] = callFrame;
        if (!pmc1q5.t9MFRI.isValid(IZbVtKR)) {
          throw new Error("Invalid QR Code version");
        }
        if (typeof B1rCHkx === "undefined") {
          B1rCHkx = pmc1q5.q4f6HN1.BYTE;
        }
        const value2 = pmc1q5.l1TEjWl.getSymbolTotalCodewords(IZbVtKR),
          value3 = pmc1q5.yg5NiYI.getTotalCodewordsCount(IZbVtKR, _HepyC),
          value4 = (value2 - value3) * 8;
        if (B1rCHkx === pmc1q5.q4f6HN1.MIXED) {
          return value4;
        }
        const value5 = value4 - pmc1q5.DQGe6C(B1rCHkx, IZbVtKR);
        switch (B1rCHkx) {
          case pmc1q5.q4f6HN1.NUMERIC:
            return Math.floor((value5 / 10) * 3);
          case pmc1q5.q4f6HN1.ALPHANUMERIC:
            return Math.floor((value5 / 11) * 2);
          case pmc1q5.q4f6HN1.KANJI:
            return Math.floor(value5 / 13);
          case pmc1q5.q4f6HN1.BYTE:
          default:
            return Math.floor(value5 / 8);
        }
      })([...args]);
    },
    eU6wV96(...args) {
      return (function (callFrame, ...args2) {
        [[args2.a, args2.b], args2[69]] = callFrame;
        args2[3] = undefined;
        const items2 = args2[69].q0AHxlk.from(args2.b, args2[69].q0AHxlk.M);
        if (Array.isArray(args2.a)) {
          if (args2.a.length > 1) {
            return args2[69].ieDj9B(args2.a, items2);
          }
          if (args2.a.length === 0) {
            return 1;
          }
          args2[3] = args2.a[0];
        } else {
          args2[3] = args2.a;
        }
        return args2[69].YLEOQv(args2[3].mode, args2[3].getLength(), items2);
      })([...args]);
    },
    Bi9zaPt(...args) {
      return (function (callFrame, ...args2) {
        [[args2[191]], args2[-97]] = callFrame;
        if (!args2[-97]._fEuAlJ.isValid(args2[191]) || args2[191] < 7) {
          throw new Error("Invalid QR Code version");
        }
        args2[-230] = args2[191] << 12;
        while (args2[-97].TL9IyA6.getBCHDigit(args2[-230]) - args2[-97].jRJRF78 >= 0)
          args2[-230] ^=
            args2[-97].FHINLix << (args2[-97].TL9IyA6.getBCHDigit(args2[-230]) - args2[-97].jRJRF78);
        return (args2[191] << 12) | args2[-230];
      })([...args]);
    },
    iJ3DLxy(...args) {
      return (function (callFrame, ...args2) {
        [[args2[139]], args2.b] = callFrame;
        args2.b.w4OiQ7(hrwOfF, 2);
        args2.b.w4OiQ7(MfwNtA, 2);
        args2.b.w4OiQ7(TccqBP, 2);
        args2.b.w4OiQ7(eh6HOg, 3);
        const value2 = args2.b.IZqNcm(),
          value3 = args2.b.bxw6MM(),
          value4 = args2.b.Pv04OiI(),
          value5 = args2.b.qQJCrv(),
          value6 = args2.b.kPn8qbW(),
          value7 =
            (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0),
          value8 = value2.getBCHDigit(value7);
        function eh6HOg(...args3) {
          var options3 = {
            get iZgEoT() {
              return args2[139];
            },
          };
          return args2.b.YIowmR(args3, options3);
        }
        function TccqBP(...args3) {
          var options3 = {
            get mWdT25h() {
              return value5;
            },
          };
          return args2.b.hBw9584(args3, options3);
        }
        function MfwNtA(...args3) {
          var options3 = {
            kUnI7BU(...args4) {
              return args2.b.w4OiQ7(...args4);
            },
            VQCJxff(...args4) {
              return TccqBP(...args4);
            },
            kQnVdZ(...args4) {
              return args2.b.oAGrMR(...args4);
            },
          };
          return args2.b.rh5ji9t(args3, options3);
        }
        function hrwOfF(...args3) {
          var options3 = {
            get xlZAVY() {
              return args2[139];
            },
            get y20O2n() {
              return value5;
            },
            Xgzdag(...args4) {
              return MfwNtA(...args4);
            },
          };
          return args2.b.PGhnlXA(args3, options3);
        }
        args2[139].from = args2.b.w4OiQ7(function _HepyC(...args3) {
          var options3 = {
            get XTMBvYo() {
              return value6;
            },
          };
          return args2.b.MN6t5_y(args3, options3);
        }, 2);
        args2[139].getCapacity = args2.b.w4OiQ7(function pmc1q5(...args3) {
          var options3 = {
            get t9MFRI() {
              return value6;
            },
            get q4f6HN1() {
              return value5;
            },
            get l1TEjWl() {
              return value2;
            },
            get yg5NiYI() {
              return value3;
            },
            DQGe6C(...args4) {
              return TccqBP(...args4);
            },
          };
          return args2.b.e5w2x72(args3, options3);
        }, 3);
        args2[139].getBestVersionForData = args2.b.w4OiQ7(function _HepyC(...args3) {
          var options3 = {
            get q0AHxlk() {
              return value4;
            },
            ieDj9B(...args4) {
              return hrwOfF(...args4);
            },
            YLEOQv(...args4) {
              return eh6HOg(...args4);
            },
          };
          return args2.b._rbQ9F(args3, options3);
        }, 2);
        args2[139].getEncodedBits = args2.b.w4OiQ7(function B1rCHkx(...args3) {
          var options3 = {
            get _fEuAlJ() {
              return value6;
            },
            get TL9IyA6() {
              return value2;
            },
            get jRJRF78() {
              return value8;
            },
            get FHINLix() {
              return value7;
            },
          };
          return args2.b.t91jl5t(args3, options3);
        });
      })([...args]);
    },
  };
  if (state048) {
    return state041;
  }
  state048 = 1;
  helper188(function (...args) {
    var options3 = {
      w4OiQ7(...args2) {
        return helper188(...args2);
      },
      IZqNcm(...args2) {
        return helper410(...args2);
      },
      bxw6MM(...args2) {
        return helper417(...args2);
      },
      Pv04OiI(...args2) {
        return helper411(...args2);
      },
      qQJCrv(...args2) {
        return helper423(...args2);
      },
      kPn8qbW(...args2) {
        return helper421(...args2);
      },
      YIowmR(...args2) {
        return options2.wjNbv3f(...args2);
      },
      hBw9584(...args2) {
        return options2.SKAqsh(...args2);
      },
      oAGrMR(...args2) {
        return options2.jQimU7S(...args2);
      },
      rh5ji9t(...args2) {
        return options2.lAuCRjm(...args2);
      },
      PGhnlXA(...args2) {
        return options2.uNM_xQT(...args2);
      },
      MN6t5_y(...args2) {
        return options2.y2Kk6m(...args2);
      },
      e5w2x72(...args2) {
        return options2.yXwVbk(...args2);
      },
      _rbQ9F(...args2) {
        return options2.eU6wV96(...args2);
      },
      t91jl5t(...args2) {
        return options2.Bi9zaPt(...args2);
      },
    };
    return options2.iJ3DLxy(args, options3);
  })(state041);
  return state041;
}
state049 = {};
state050 = void 0;
/* obKS5cY */
function helper425() {
  const options2 = {
    get BMI1xx() {
      return state050;
    },
    set BMI1xx(arg1) {
      state050 = arg1;
    },
    get KbWGZ5Y() {
      return state049;
    },
    set KbWGZ5Y(arg1) {
      state049 = arg1;
    },
    D8pPo3(...args) {
      return helper410(...args);
    },
    kw1XqO0(...args) {
      return helper188(...args);
    },
    xFc3se(...args) {
      return (function (callFrame) {
        var [[IZbVtKR, _HepyC], B1rCHkx] = callFrame;
        const value6 = (IZbVtKR.bit << 3) | _HepyC;
        let value7 = value6 << 10;
        while (B1rCHkx.wiJ_lq0.getBCHDigit(value7) - B1rCHkx.hEpKAz >= 0)
          value7 ^= B1rCHkx.ipfIkS << (B1rCHkx.wiJ_lq0.getBCHDigit(value7) - B1rCHkx.hEpKAz);
        return ((value6 << 10) | value7) ^ B1rCHkx.o0fnn_;
      })([...args]);
    },
  };
  if (state050) {
    return state049;
  }
  state050 = 1;
  const value2 = helper410(),
    value3 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0),
    value4 = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1),
    value5 = value2.getBCHDigit(value3);
  state049.getEncodedBits = helper188(function yukjjsI(...args) {
    var options3 = {
      get wiJ_lq0() {
        return value2;
      },
      get hEpKAz() {
        return value5;
      },
      get ipfIkS() {
        return value3;
      },
      get o0fnn_() {
        return value4;
      },
    };
    return options2.xFc3se(args, options3);
  }, 2);
  return state049;
}
state051 = {};
state052 = void 0;
state053 = void 0;
/* kE3CzMi */
function helper426() {
  const options2 = {
    get tlVbYz() {
      return state053;
    },
    set tlVbYz(arg1) {
      state053 = arg1;
    },
    get B1xehj() {
      return state052;
    },
    set B1xehj(arg1) {
      state052 = arg1;
    },
    TKLIzR(...args) {
      return helper423(...args);
    },
    tCGo2k(...args) {
      return helper188(...args);
    },
    JUUPq5(...args) {
      return (function (callFrame) {
        var [[IZbVtKR], _HepyC] = callFrame;
        return 10 * Math.floor(IZbVtKR / 3) + (IZbVtKR % 3 ? (IZbVtKR % 3) * 3 + 1 : 0);
      })([...args]);
    },
  };
  if (state053) {
    return state052;
  }
  state053 = 1;
  const value2 = helper423();
  function B1rCHkx(arg1) {
    this.mode = value2.NUMERIC;
    this.data = arg1.toString();
  }
  B1rCHkx.getBitsLength = helper188(function _HepyC(...args) {
    var options3 = {};
    return options2.JUUPq5(args, options3);
  });
  B1rCHkx.prototype.getLength = function IZbVtKR() {
    return this.data.length;
  };
  B1rCHkx.prototype.getBitsLength = function IZbVtKR() {
    return B1rCHkx.getBitsLength(this.data.length);
  };
  B1rCHkx.prototype.write = function IZbVtKR(arg1) {
    let value3, value4, value5;
    for (value3 = 0; value3 + 3 <= this.data.length; value3 += 3) {
      value4 = this.data.substr(value3, 3);
      value5 = parseInt(value4, 10);
      arg1.put(value5, 10);
    }
    const value6 = this.data.length - value3;
    if (value6 > 0) {
      value4 = this.data.substr(value3);
      value5 = parseInt(value4, 10);
      arg1.put(value5, value6 * 3 + 1);
    }
  };
  state052 = B1rCHkx;
  return state052;
}
state054 = void 0;
state055 = void 0;
/* wLjVUXk */
function helper427() {
  const options2 = {
    get SnGbEPK() {
      return state055;
    },
    set SnGbEPK(arg1) {
      state055 = arg1;
    },
    get JndeAi() {
      return state054;
    },
    set JndeAi(arg1) {
      state054 = arg1;
    },
    Z1XW_PA(...args) {
      return helper423(...args);
    },
    mFJM3gU(...args) {
      return helper188(...args);
    },
    ZD8oix4(...args) {
      return (function (callFrame, ...args2) {
        [[args2.a], args2.b] = callFrame;
        return 11 * Math.floor(args2.a / 2) + 6 * (args2.a % 2);
      })([...args]);
    },
  };
  if (state055) {
    return state054;
  }
  state055 = 1;
  const value2 = helper423(),
    items2 = [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
      "I",
      "J",
      "K",
      "L",
      "M",
      "N",
      "O",
      "P",
      "Q",
      "R",
      "S",
      "T",
      "U",
      "V",
      "W",
      "X",
      "Y",
      "Z",
      " ",
      "$",
      "%",
      "*",
      "+",
      "-",
      ".",
      "/",
      ":",
    ];
  function pmc1q5(arg1) {
    this.mode = value2.ALPHANUMERIC;
    this.data = arg1;
  }
  pmc1q5.getBitsLength = helper188(function _HepyC(...args) {
    var options3 = {};
    return options2.ZD8oix4(args, options3);
  });
  pmc1q5.prototype.getLength = function IZbVtKR() {
    return this.data.length;
  };
  pmc1q5.prototype.getBitsLength = function IZbVtKR() {
    return pmc1q5.getBitsLength(this.data.length);
  };
  pmc1q5.prototype.write = function IZbVtKR(arg1) {
    let value3;
    for (value3 = 0; value3 + 2 <= this.data.length; value3 += 2) {
      let value4 = items2.indexOf(this.data[value3]) * 45;
      value4 += items2.indexOf(this.data[value3 + 1]);
      arg1.put(value4, 11);
    }
    if (this.data.length % 2) {
      arg1.put(items2.indexOf(this.data[value3]), 6);
    }
  };
  state054 = pmc1q5;
  return state054;
}
state056 = void 0;
state057 = void 0;
/* XuGke3 */
function helper428() {
  const options2 = {
    get mjPB7xj() {
      return state057;
    },
    set mjPB7xj(arg1) {
      state057 = arg1;
    },
    get jppFy7P() {
      return state056;
    },
    set jppFy7P(arg1) {
      state056 = arg1;
    },
    SEUWubk(...args) {
      return helper423(...args);
    },
    jSDJeI(...args) {
      return helper188(...args);
    },
    epwCu01(...args) {
      return (function (callFrame, ...args2) {
        [[args2[102]], args2[1]] = callFrame;
        return args2[102] * 8;
      })([...args]);
    },
  };
  if (state057) {
    return state056;
  }
  state057 = 1;
  const value2 = helper423();
  function B1rCHkx(arg1) {
    this.mode = value2.BYTE;
    typeof arg1 === "string"
      ? (this.data = new TextEncoder().encode(arg1))
      : (this.data = new Uint8Array(arg1));
  }
  B1rCHkx.getBitsLength = helper188(function _HepyC(...args) {
    var options3 = {};
    return options2.epwCu01(args, options3);
  });
  B1rCHkx.prototype.getLength = function IZbVtKR() {
    return this.data.length;
  };
  B1rCHkx.prototype.getBitsLength = function IZbVtKR() {
    return B1rCHkx.getBitsLength(this.data.length);
  };
  B1rCHkx.prototype.write = function (arg1) {
    for (let index2 = 0, index3 = this.data.length; index2 < index3; index2++)
      arg1.put(this.data[index2], 8);
  };
  state056 = B1rCHkx;
  return state056;
}
state058 = void 0;
state059 = void 0;
/* HXdgrz */
function helper429() {
  const options2 = {
    get mzvcw3M() {
      return state059;
    },
    set mzvcw3M(arg1) {
      state059 = arg1;
    },
    get nhhthg() {
      return state058;
    },
    set nhhthg(arg1) {
      state058 = arg1;
    },
    qhnY3m(...args) {
      return helper423(...args);
    },
    Cu0TRT(...args) {
      return helper410(...args);
    },
    AlZGrQJ(...args) {
      return helper188(...args);
    },
    GVBXDg(...args) {
      return (function (callFrame) {
        var [[IZbVtKR], _HepyC] = callFrame;
        return IZbVtKR * 13;
      })([...args]);
    },
  };
  if (state059) {
    return state058;
  }
  state059 = 1;
  const value2 = helper423(),
    value3 = helper410();
  function pmc1q5(arg1) {
    this.mode = value2.KANJI;
    this.data = arg1;
  }
  pmc1q5.getBitsLength = helper188(function _HepyC(...args) {
    var options3 = {};
    return options2.GVBXDg(args, options3);
  });
  pmc1q5.prototype.getLength = function IZbVtKR() {
    return this.data.length;
  };
  pmc1q5.prototype.getBitsLength = function IZbVtKR() {
    return pmc1q5.getBitsLength(this.data.length);
  };
  pmc1q5.prototype.write = function (arg1) {
    let value4;
    for (value4 = 0; value4 < this.data.length; value4++) {
      let value5 = value3.toSJIS(this.data[value4]);
      if (value5 >= 33088 && value5 <= 40956) {
        value5 -= 33088;
      } else {
        if (value5 >= 57408 && value5 <= 60351) {
          value5 -= 49472;
        } else {
          throw new Error(
            "Invalid SJIS character: " + this.data[value4] + "\n" + "Make sure your charset is UTF-8",
          );
        }
      }
      value5 = ((value5 >>> 8) & 255) * 192 + (value5 & 255);
      arg1.put(value5, 13);
    }
  };
  state058 = pmc1q5;
  return state058;
}
state060 = {
  exports: {},
};
state061 = void 0;
/* zQJ_AR */
function helper430() {
  const options2 = {
    get Bbs_UpQ() {
      return state061;
    },
    set Bbs_UpQ(arg1) {
      state061 = arg1;
    },
    get afIkjX() {
      return state060;
    },
    x8IQfE(...args) {
      return helper188(...args);
    },
    HCcvC9(...args) {
      return (function (
        callFrame,
        arg1,
        arg2,
        arg3,
        arg4,
        arg5,
        arg6,
        arg7,
        arg8,
        arg9,
        arg10,
        arg11,
        arg12,
        arg13,
      ) {
        var [[nwyHr2, EGo3N3, RI1NN1], UMn1DD] = callFrame;
        arg1 = {};
        arg2 = {};
        arg2[EGo3N3] = 0;
        arg3 = UMn1DD.RPP0bf.PriorityQueue.make();
        arg3.push(EGo3N3, 0);
        arg4 = void 0;
        arg5 = void 0;
        arg6 = void 0;
        arg7 = void 0;
        arg8 = void 0;
        arg9 = void 0;
        arg10 = void 0;
        arg11 = void 0;
        arg12 = void 0;
        while (!arg3.empty()) {
          arg4 = arg3.pop();
          arg5 = arg4.value;
          arg7 = arg4.cost;
          arg8 = nwyHr2[arg5] || {};
          for (arg6 in arg8)
            if (arg8.hasOwnProperty(arg6)) {
              arg9 = arg8[arg6];
              arg10 = arg7 + arg9;
              arg11 = arg2[arg6];
              arg12 = typeof arg2[arg6] === "undefined";
              if (arg12 || arg11 > arg10) {
                arg2[arg6] = arg10;
                arg3.push(arg6, arg10);
                arg1[arg6] = arg5;
              }
            }
        }
        if (typeof RI1NN1 !== "undefined" && typeof arg2[RI1NN1] === "undefined") {
          arg13 = ["Could not find a path from ", EGo3N3, " to ", RI1NN1, "."].join("");
          throw new Error(arg13);
        }
        return arg1;
      })([...args]);
    },
    Lri4Ke(...args) {
      return (function (callFrame, ...args2) {
        [[args2[-48], args2.b], args2.c] = callFrame;
        args2.d = [];
        args2[4] = args2.b;
        while (args2[4]) {
          args2.d.push(args2[4]);
          args2[-48][args2[4]];
          args2[4] = args2[-48][args2[4]];
        }
        args2.d.reverse();
        return args2.d;
      })([...args]);
    },
    lXFgLen(...args) {
      return (function (callFrame, ...args2) {
        [[args2[69], args2[-107], args2[2]], args2.d] = callFrame;
        args2[219] = args2.d.wN9Wu4m.single_source_shortest_paths(args2[69], args2[-107], args2[2]);
        return args2.d.wN9Wu4m.extract_shortest_path_from_predecessor_list(args2[219], args2[2]);
      })([...args]);
    },
    N8BsNL(...args) {
      return (function (callFrame, ...args2) {
        [[args2[-49]], args2[-23]] = callFrame;
        args2[138] = args2[-23].jDh0b3.PriorityQueue;
        args2[148] = {};
        args2[-185] = undefined;
        args2[-49] = args2[-49] || {};
        for (args2[-185] in args2[138])
          if (args2[138].hasOwnProperty(args2[-185])) {
            args2[148][args2[-185]] = args2[138][args2[-185]];
          }
        args2[148].queue = [];
        args2[148].sorter = args2[-49].sorter || args2[138].default_sorter;
        return args2[148];
      })([...args]);
    },
    nf6oc8l(...args) {
      return (function (callFrame, ...args2) {
        [[args2[6], args2[1]], args2.c] = callFrame;
        return args2[6].cost - args2[1].cost;
      })([...args]);
    },
    hwwr6b(...args) {
      return (function (callFrame, ...args2) {
        var value2;
        [[args2[230]], args2[-193]] = callFrame;
        value2 = {
          single_source_shortest_paths: args2[-193].GxncAE(function (...args3) {
            var options3 = {
              get RPP0bf() {
                return value2;
              },
            };
            return args2[-193].RepPuPe(args3, options3);
          }, 3),
          extract_shortest_path_from_predecessor_list: args2[-193].GxncAE(function (...args3) {
            var options3 = {};
            return args2[-193].GfXQIxF(args3, options3);
          }, 2),
          find_path: args2[-193].GxncAE(function (...args3) {
            var options3 = {
              get wN9Wu4m() {
                return value2;
              },
            };
            return args2[-193].uxn1BIa(args3, options3);
          }, 3),
          PriorityQueue: {
            make: args2[-193].GxncAE(function (...args3) {
              var options3 = {
                get jDh0b3() {
                  return value2;
                },
              };
              return args2[-193].tOq6W5(args3, options3);
            }),
            default_sorter: args2[-193].GxncAE(function (...args3) {
              var options3 = {};
              return args2[-193].pWIwxr(args3, options3);
            }, 2),
            push: function (arg1, arg2) {
              var options3 = {
                value: arg1,
                cost: arg2,
              };
              this.queue.push(options3);
              this.queue.sort(this.sorter);
            },
            pop: function () {
              return this.queue.shift();
            },
            empty: function () {
              return this.queue.length === 0;
            },
          },
        };
        {
          args2[230].exports = value2;
        }
      })([...args]);
    },
  };
  if (state061) {
    return state060.exports;
  }
  state061 = 1;
  helper188(function (...args) {
    var options3 = {
      GxncAE(...args2) {
        return helper188(...args2);
      },
      RepPuPe(...args2) {
        return options2.HCcvC9(...args2);
      },
      GfXQIxF(...args2) {
        return options2.Lri4Ke(...args2);
      },
      uxn1BIa(...args2) {
        return options2.lXFgLen(...args2);
      },
      tOq6W5(...args2) {
        return options2.N8BsNL(...args2);
      },
      pWIwxr(...args2) {
        return options2.nf6oc8l(...args2);
      },
    };
    return options2.hwwr6b(args, options3);
  })(state060);
  return state060.exports;
}
state062 = void 0;
/* UalbdGF */
function helper431() {
  const options2 = {
    get ac158a() {
      return state062;
    },
    set ac158a(arg1) {
      state062 = arg1;
    },
    get tMqtHe() {
      return state051;
    },
    YF4e0FJ(...args) {
      return helper188(...args);
    },
    onmFia(...args) {
      return helper423(...args);
    },
    AskMKc(...args) {
      return helper426(...args);
    },
    cRwzbhG(...args) {
      return helper427(...args);
    },
    pmxHLZK(...args) {
      return helper428(...args);
    },
    pbUDVo1(...args) {
      return helper429(...args);
    },
    uWnvLQ(...args) {
      return helper422(...args);
    },
    YGuYeu(...args) {
      return helper410(...args);
    },
    SryqOm(...args) {
      return helper430(...args);
    },
    JeHhrD(...args) {
      return (function (callFrame) {
        var [[IZbVtKR], _HepyC] = callFrame;
        return unescape(encodeURIComponent(IZbVtKR)).length;
      })([...args]);
    },
    t3BjM7(...args) {
      return (function (callFrame) {
        var [[IZbVtKR, _HepyC, B1rCHkx], pmc1q5] = callFrame;
        const items2 = [];
        let value2;
        while ((value2 = IZbVtKR.exec(B1rCHkx)) !== null)
          items2.push({
            data: value2[0],
            index: value2.index,
            mode: _HepyC,
            length: value2[0].length,
          });
        return items2;
      })([...args]);
    },
    ZfEGM69(...args) {
      return (function (callFrame, ...args2) {
        [[args2[16], args2.d], args2.e] = callFrame;
        return args2[16].index - args2.d.index;
      })([...args]);
    },
    IN1_Ls(...args) {
      return (function (callFrame, ...args2) {
        [[args2[125]], args2[1]] = callFrame;
        return {
          data: args2[125].data,
          mode: args2[125].mode,
          length: args2[125].length,
        };
      })([...args]);
    },
    pawLih(...args) {
      return (function (callFrame, ...args2) {
        [[args2.a], args2[148]] = callFrame;
        const value2 = args2[148].lbnrOx(args2[148].eteVug.NUMERIC, args2[148].p8m19FO.NUMERIC, args2.a),
          value3 = args2[148].lbnrOx(
            args2[148].eteVug.ALPHANUMERIC,
            args2[148].p8m19FO.ALPHANUMERIC,
            args2.a,
          );
        args2[2] = undefined;
        args2[3] = undefined;
        args2[148].zpaWXTD.isKanjiModeEnabled()
          ? ((args2[2] = args2[148].lbnrOx(args2[148].eteVug.BYTE, args2[148].p8m19FO.BYTE, args2.a)),
            (args2[3] = args2[148].lbnrOx(args2[148].eteVug.KANJI, args2[148].p8m19FO.KANJI, args2.a)))
          : ((args2[2] = args2[148].lbnrOx(
              args2[148].eteVug.BYTE_KANJI,
              args2[148].p8m19FO.BYTE,
              args2.a,
            )),
            (args2[3] = []));
        const value4 = value2.concat(value3, args2[2], args2[3]);
        return value4
          .sort(
            args2[148].NrsPxks(function (...args3) {
              var options3 = {};
              return args2[148].XPc9hFy(args3, options3);
            }, 2),
          )
          .map(
            args2[148].NrsPxks(function (...args3) {
              var options3 = {};
              return args2[148].Iy5xR3(args3, options3);
            }),
          );
      })([...args]);
    },
    RFQ3zT(...args) {
      return (function (callFrame, ...args2) {
        [[args2[-146], args2.b], args2[35]] = callFrame;
        switch (args2.b) {
          case args2[35].Tcnl5IF.NUMERIC:
            return args2[35].kCDxJb.getBitsLength(args2[-146]);
          case args2[35].Tcnl5IF.ALPHANUMERIC:
            return args2[35].qHILVR1.getBitsLength(args2[-146]);
          case args2[35].Tcnl5IF.KANJI:
            return args2[35].lIFvn7Z.getBitsLength(args2[-146]);
          case args2[35].Tcnl5IF.BYTE:
            return args2[35].lBqM0RD.getBitsLength(args2[-146]);
        }
      })([...args]);
    },
    pXQp8B9(...args) {
      return (function (callFrame) {
        var [[IZbVtKR, _HepyC], B1rCHkx] = callFrame;
        const value2 = IZbVtKR.length - 1 >= 0 ? IZbVtKR[IZbVtKR.length - 1] : null;
        if (value2 && value2.mode === _HepyC.mode) {
          IZbVtKR[IZbVtKR.length - 1].data += _HepyC.data;
          return IZbVtKR;
        }
        IZbVtKR.push(_HepyC);
        return IZbVtKR;
      })([...args]);
    },
    _aMuErs(...args) {
      return (function (callFrame) {
        var [[IZbVtKR], _HepyC] = callFrame;
        return IZbVtKR.reduce(
          _HepyC.sI92vQ(function (...args2) {
            var options3 = {};
            return _HepyC.nE34Ma(args2, options3);
          }, 2),
          [],
        );
      })([...args]);
    },
    hYFua5(...args) {
      return (function (callFrame) {
        var [[IZbVtKR], _HepyC] = callFrame;
        const items2 = [];
        for (let index2 = 0; index2 < IZbVtKR.length; index2++) {
          const value2 = IZbVtKR[index2];
          switch (value2.mode) {
            case _HepyC.cwvNNi.NUMERIC:
              items2.push([
                value2,
                {
                  data: value2.data,
                  mode: _HepyC.cwvNNi.ALPHANUMERIC,
                  length: value2.length,
                },
                {
                  data: value2.data,
                  mode: _HepyC.cwvNNi.BYTE,
                  length: value2.length,
                },
              ]);
              break;
            case _HepyC.cwvNNi.ALPHANUMERIC:
              items2.push([
                value2,
                {
                  data: value2.data,
                  mode: _HepyC.cwvNNi.BYTE,
                  length: value2.length,
                },
              ]);
              break;
            case _HepyC.cwvNNi.KANJI:
              items2.push([
                value2,
                {
                  data: value2.data,
                  mode: _HepyC.cwvNNi.BYTE,
                  length: _HepyC.JBj4C7(value2.data),
                },
              ]);
              break;
            case _HepyC.cwvNNi.BYTE:
              items2.push([
                {
                  data: value2.data,
                  mode: _HepyC.cwvNNi.BYTE,
                  length: _HepyC.JBj4C7(value2.data),
                },
              ]);
          }
        }
        return items2;
      })([...args]);
    },
    dTOgzQD(...args) {
      return (function (callFrame, ...args2) {
        [[args2[-207], args2[-211]], args2[2]] = callFrame;
        const options3 = {},
          options4 = {
            start: {},
          };
        args2.e = ["start"];
        for (let index2 = 0; index2 < args2[-207].length; index2++) {
          const value2 = args2[-207][index2],
            items2 = [];
          for (let index3 = 0; index3 < value2.length; index3++) {
            const value3 = value2[index3],
              value4 = "" + index2 + index3;
            items2.push(value4);
            options3[value4] = {
              node: value3,
              lastCount: 0,
            };
            options4[value4] = {};
            for (let index4 = 0; index4 < args2.e.length; index4++) {
              const value5 = args2.e[index4];
              if (options3[value5] && options3[value5].node.mode === value3.mode) {
                options4[value5][value4] =
                  args2[2].JijcJ4r(options3[value5].lastCount + value3.length, value3.mode) -
                  args2[2].JijcJ4r(options3[value5].lastCount, value3.mode);
                options3[value5].lastCount += value3.length;
              } else {
                if (options3[value5]) {
                  options3[value5].lastCount = value3.length;
                }
                options4[value5][value4] =
                  args2[2].JijcJ4r(value3.length, value3.mode) +
                  4 +
                  args2[2].wYOag9r.getCharCountIndicator(value3.mode, args2[-211]);
              }
            }
          }
          args2.e = items2;
        }
        for (let index2 = 0; index2 < args2.e.length; index2++) options4[args2.e[index2]].end = 0;
        return {
          map: options4,
          table: options3,
        };
      })([...args]);
    },
    qRFoBX(...args) {
      return (function (callFrame) {
        var [[IZbVtKR, _HepyC], B1rCHkx] = callFrame;
        let value2;
        const value3 = B1rCHkx.AJjoxL.getBestModeForData(IZbVtKR);
        value2 = B1rCHkx.AJjoxL.from(_HepyC, value3);
        if (value2 !== B1rCHkx.AJjoxL.BYTE && value2.bit < value3.bit) {
          throw new Error(
            '"' +
              IZbVtKR +
              '"' +
              " cannot be encoded with mode " +
              B1rCHkx.AJjoxL.toString(value2) +
              ".\n Suggested mode is: " +
              B1rCHkx.AJjoxL.toString(value3),
          );
        }
        if (value2 === B1rCHkx.AJjoxL.KANJI && !B1rCHkx.gdvfrqm.isKanjiModeEnabled()) {
          value2 = B1rCHkx.AJjoxL.BYTE;
        }
        switch (value2) {
          case B1rCHkx.AJjoxL.NUMERIC:
            return new B1rCHkx.JWeUBh(IZbVtKR);
          case B1rCHkx.AJjoxL.ALPHANUMERIC:
            return new B1rCHkx.lby18B(IZbVtKR);
          case B1rCHkx.AJjoxL.KANJI:
            return new B1rCHkx.dRcIB8X(IZbVtKR);
          case B1rCHkx.AJjoxL.BYTE:
            return new B1rCHkx.u2oUpSY(IZbVtKR);
        }
      })([...args]);
    },
    CqWvPgT(...args) {
      return (function (callFrame) {
        var [[IZbVtKR, _HepyC], B1rCHkx] = callFrame;
        if (typeof _HepyC === "string") {
          IZbVtKR.push(B1rCHkx.pwYRCTa(_HepyC, null));
        } else {
          if (_HepyC.data) {
            IZbVtKR.push(B1rCHkx.pwYRCTa(_HepyC.data, _HepyC.mode));
          }
        }
        return IZbVtKR;
      })([...args]);
    },
    yrXFuY(...args) {
      return (function (callFrame, ...args2) {
        [[args2[130]], args2[-43]] = callFrame;
        return args2[130].reduce(
          args2[-43].__J_ijp(function (...args3) {
            var options3 = {
              pwYRCTa(...args4) {
                return args2[-43].GZWjr3(...args4);
              },
            };
            return args2[-43].WMXX1B(args3, options3);
          }, 2),
          [],
        );
      })([...args]);
    },
    dnFgYJa(...args) {
      return (function (callFrame) {
        var [[IZbVtKR, _HepyC], B1rCHkx] = callFrame;
        const value2 = B1rCHkx.DrQFAsn(IZbVtKR, B1rCHkx.psp5K9p.isKanjiModeEnabled()),
          value3 = B1rCHkx.lJhiPR(value2),
          value4 = B1rCHkx.DIBOsCM(value3, _HepyC),
          value5 = B1rCHkx.sNTfUH.find_path(value4.map, "start", "end"),
          items2 = [];
        for (let index2 = 1; index2 < value5.length - 1; index2++)
          items2.push(value4.table[value5[index2]].node);
        return B1rCHkx.YJGB2r.fromArray(B1rCHkx.YJqiBLS(items2));
      })([...args]);
    },
    qUiZyi(...args) {
      return (function (callFrame, ...args2) {
        [[args2.a], args2[-59]] = callFrame;
        return args2[-59].Dssv1L.fromArray(
          args2[-59].dKuCRgs(args2.a, args2[-59].NpR5l9f.isKanjiModeEnabled()),
        );
      })([...args]);
    },
    H6jeIA(...args) {
      return (function (callFrame, ...args2) {
        [[args2[92]], args2.b] = callFrame;
        args2.b.DtjMqrv(Ff6dCA, 2);
        args2.b.DtjMqrv(HJAREO, 2);
        args2.b.DtjMqrv(ksWurxp);
        args2.b.DtjMqrv(UMn1DD);
        args2.b.DtjMqrv(RI1NN1, 2);
        args2.b.DtjMqrv(EGo3N3);
        args2.b.DtjMqrv(nwyHr2, 3);
        args2.b.DtjMqrv(Ma0anq);
        const value2 = args2.b._WH3FZ(),
          value3 = args2.b.RZGqbeR(),
          value4 = args2.b.T42bmfd(),
          value5 = args2.b.mcD5Z3a(),
          value6 = args2.b.K5bApJ(),
          value7 = args2.b.k1IR3u(),
          value8 = args2.b.ykLhjZ(),
          value9 = args2.b.nNya7X6();
        function Ma0anq(...args3) {
          var options3 = {};
          return args2.b.R7db4F(args3, options3);
        }
        function nwyHr2(...args3) {
          var options3 = {};
          return args2.b.vOEVP0(args3, options3);
        }
        function EGo3N3(...args3) {
          var options3 = {
            get eteVug() {
              return value7;
            },
            get p8m19FO() {
              return value2;
            },
            get zpaWXTD() {
              return value8;
            },
            lbnrOx(...args4) {
              return nwyHr2(...args4);
            },
            NrsPxks(...args4) {
              return args2.b.DtjMqrv(...args4);
            },
            XPc9hFy(...args4) {
              return args2.b.Vv2K2mD(...args4);
            },
            Iy5xR3(...args4) {
              return args2.b.tnzGED(...args4);
            },
          };
          return args2.b.DWqpio(args3, options3);
        }
        function RI1NN1(...args3) {
          var options3 = {
            get Tcnl5IF() {
              return value2;
            },
            get kCDxJb() {
              return value3;
            },
            get qHILVR1() {
              return value4;
            },
            get lIFvn7Z() {
              return value6;
            },
            get lBqM0RD() {
              return value5;
            },
          };
          return args2.b.uoN7He0(args3, options3);
        }
        function UMn1DD(...args3) {
          var options3 = {
            sI92vQ(...args4) {
              return args2.b.DtjMqrv(...args4);
            },
            nE34Ma(...args4) {
              return args2.b.Ymi47F(...args4);
            },
          };
          return args2.b.hRSJBAq(args3, options3);
        }
        function ksWurxp(...args3) {
          var options3 = {
            get cwvNNi() {
              return value2;
            },
            JBj4C7(...args4) {
              return Ma0anq(...args4);
            },
          };
          return args2.b.s4Aahs(args3, options3);
        }
        function HJAREO(...args3) {
          var value10;
          value10 = {
            get wYOag9r() {
              return value2;
            },
            JijcJ4r(...args4) {
              return RI1NN1(...args4);
            },
          };
          return args2.b.nogTqVS(args3, value10);
        }
        function Ff6dCA(...args3) {
          var options3 = {
            get AJjoxL() {
              return value2;
            },
            get gdvfrqm() {
              return value8;
            },
            get JWeUBh() {
              return value3;
            },
            get lby18B() {
              return value4;
            },
            get dRcIB8X() {
              return value6;
            },
            get u2oUpSY() {
              return value5;
            },
          };
          return args2.b.Fh7zqfF(args3, options3);
        }
        args2[92].fromArray = args2.b.DtjMqrv(function _HepyC(...args3) {
          var options3 = {
            __J_ijp(...args4) {
              return args2.b.DtjMqrv(...args4);
            },
            GZWjr3(...args4) {
              return Ff6dCA(...args4);
            },
            WMXX1B(...args4) {
              return args2.b.u3ToGum(...args4);
            },
          };
          return args2.b.HCSMBzC(args3, options3);
        });
        args2[92].fromString = args2.b.DtjMqrv(function _HepyC(...args3) {
          var options3 = {
            get psp5K9p() {
              return value8;
            },
            get sNTfUH() {
              return value9;
            },
            get YJGB2r() {
              return args2[92];
            },
            DrQFAsn(...args4) {
              return EGo3N3(...args4);
            },
            lJhiPR(...args4) {
              return ksWurxp(...args4);
            },
            DIBOsCM(...args4) {
              return HJAREO(...args4);
            },
            YJqiBLS(...args4) {
              return UMn1DD(...args4);
            },
          };
          return args2.b.FltCUlh(args3, options3);
        }, 2);
        args2[92].rawSplit = args2.b.DtjMqrv(function _HepyC(...args3) {
          var options3 = {
            get Dssv1L() {
              return args2[92];
            },
            get NpR5l9f() {
              return value8;
            },
            dKuCRgs(...args4) {
              return EGo3N3(...args4);
            },
          };
          return args2.b.DJSUgux(args3, options3);
        });
      })([...args]);
    },
  };
  if (state062) {
    return state051;
  }
  state062 = 1;
  helper188(function (...args) {
    var value2;
    value2 = {
      DtjMqrv(...args2) {
        return helper188(...args2);
      },
      _WH3FZ(...args2) {
        return helper423(...args2);
      },
      RZGqbeR(...args2) {
        return helper426(...args2);
      },
      T42bmfd(...args2) {
        return helper427(...args2);
      },
      mcD5Z3a(...args2) {
        return helper428(...args2);
      },
      K5bApJ(...args2) {
        return helper429(...args2);
      },
      k1IR3u(...args2) {
        return helper422(...args2);
      },
      ykLhjZ(...args2) {
        return helper410(...args2);
      },
      nNya7X6(...args2) {
        return helper430(...args2);
      },
      R7db4F(...args2) {
        return options2.JeHhrD(...args2);
      },
      vOEVP0(...args2) {
        return options2.t3BjM7(...args2);
      },
      Vv2K2mD(...args2) {
        return options2.ZfEGM69(...args2);
      },
      tnzGED(...args2) {
        return options2.IN1_Ls(...args2);
      },
      DWqpio(...args2) {
        return options2.pawLih(...args2);
      },
      uoN7He0(...args2) {
        return options2.RFQ3zT(...args2);
      },
      Ymi47F(...args2) {
        return options2.pXQp8B9(...args2);
      },
      hRSJBAq(...args2) {
        return options2._aMuErs(...args2);
      },
      s4Aahs(...args2) {
        return options2.hYFua5(...args2);
      },
      nogTqVS(...args2) {
        return options2.dTOgzQD(...args2);
      },
      Fh7zqfF(...args2) {
        return options2.qRFoBX(...args2);
      },
      u3ToGum(...args2) {
        return options2.CqWvPgT(...args2);
      },
      HCSMBzC(...args2) {
        return options2.yrXFuY(...args2);
      },
      FltCUlh(...args2) {
        return options2.dnFgYJa(...args2);
      },
      DJSUgux(...args2) {
        return options2.qUiZyi(...args2);
      },
    };
    return options2.H6jeIA(args, value2);
  })(state051);
  return state051;
}
state063 = void 0;
/* W3ODSY */
function helper432() {
  var value2, value3, value4, value5, value6, value7, value8, value9, value10;
  const options2 = {
    get zV03Iv() {
      return state063;
    },
    set zV03Iv(arg1) {
      state063 = arg1;
    },
    get PEiN2p() {
      return state018;
    },
    set PEiN2p(arg1) {
      state018 = arg1;
    },
    _NrSQ42(...args) {
      return helper188(...args);
    },
    qZ5mPh8(...args) {
      return helper410(...args);
    },
    vWucpeA(...args) {
      return helper411(...args);
    },
    FYVLf2d(...args) {
      return helper412(...args);
    },
    iVzJs8q(...args) {
      return helper413(...args);
    },
    VN43M2T(...args) {
      return helper414(...args);
    },
    vbShHlz(...args) {
      return helper415(...args);
    },
    PI9FqE(...args) {
      return helper416(...args);
    },
    qGgpU3(...args) {
      return helper417(...args);
    },
    Kfck6a(...args) {
      return helper420(...args);
    },
    ywMdVQO(...args) {
      return helper424(...args);
    },
    eX637Ts(...args) {
      return helper425(...args);
    },
    gd3ZFsZ(...args) {
      return helper423(...args);
    },
    ZgUIWu(...args) {
      return helper431(...args);
    },
    VlLpE1(...args) {
      return (function (callFrame, ...args2) {
        [[args2[-13], args2[205]], args2.d] = callFrame;
        const value23 = args2[-13].size,
          value24 = args2.d.RJjQY6.getPositions(args2[205]);
        for (let index2 = 0; index2 < value24.length; index2++) {
          const value25 = value24[index2][0],
            value26 = value24[index2][1];
          for (let index3 = -1; index3 <= 7; index3++) {
            if (value25 + index3 <= -1 || value23 <= value25 + index3) {
              continue;
            }
            for (let index4 = -1; index4 <= 7; index4++) {
              if (value26 + index4 <= -1 || value23 <= value26 + index4) {
                continue;
              }
              (index3 >= 0 && index3 <= 6 && (index4 === 0 || index4 === 6)) ||
              (index4 >= 0 && index4 <= 6 && (index3 === 0 || index3 === 6)) ||
              (index3 >= 2 && index3 <= 4 && index4 >= 2 && index4 <= 4)
                ? args2[-13].set(value25 + index3, value26 + index4, true, true)
                : args2[-13].set(value25 + index3, value26 + index4, false, true);
            }
          }
        }
      })([...args]);
    },
    j0lqj5T(...args) {
      return (function (callFrame) {
        var [[IZbVtKR], _HepyC] = callFrame;
        const value23 = IZbVtKR.size;
        for (let index2 = 8; index2 < value23 - 8; index2++) {
          const value24 = index2 % 2 === 0;
          IZbVtKR.set(index2, 6, value24, true);
          IZbVtKR.set(6, index2, value24, true);
        }
      })([...args]);
    },
    KhQWIg(...args) {
      return (function (callFrame) {
        var [[IZbVtKR, _HepyC], B1rCHkx] = callFrame;
        const value23 = B1rCHkx.FSYqPl.getPositions(_HepyC);
        for (let index2 = 0; index2 < value23.length; index2++) {
          const value24 = value23[index2][0],
            value25 = value23[index2][1];
          for (let index3 = -2; index3 <= 2; index3++)
            for (let index4 = -2; index4 <= 2; index4++)
              index3 === -2 ||
              index3 === 2 ||
              index4 === -2 ||
              index4 === 2 ||
              (index3 === 0 && index4 === 0)
                ? IZbVtKR.set(value24 + index3, value25 + index4, true, true)
                : IZbVtKR.set(value24 + index3, value25 + index4, false, true);
        }
      })([...args]);
    },
    zJ5kuqv(...args) {
      return (function (callFrame, arg1, arg2) {
        var [[B1rCHkx, pmc1q5], Pc3K7d6] = callFrame;
        const value23 = B1rCHkx.size,
          value24 = Pc3K7d6.SDOVxVp.getEncodedBits(pmc1q5);
        let value25, value26, value27;
        for (let index2 = 0; index2 < 18; index2++) {
          value25 = Math.floor(index2 / 3);
          value26 = (index2 % 3) + value23 - 8 - 3;
          value27 = ((value24 >> index2) & 1) === 1;
          B1rCHkx.set(value25, value26, value27, true);
          B1rCHkx.set(value26, value25, value27, true);
        }
      })([...args]);
    },
    yy4ZzCf(...args) {
      return (function (callFrame) {
        var [[IZbVtKR, _HepyC, B1rCHkx], pmc1q5] = callFrame;
        const value23 = IZbVtKR.size,
          value24 = pmc1q5.ez0GfhO.getEncodedBits(_HepyC, B1rCHkx);
        let value25, value26;
        for (value25 = 0; value25 < 15; value25++) {
          value26 = ((value24 >> value25) & 1) === 1;
          value25 < 6
            ? IZbVtKR.set(value25, 8, value26, true)
            : value25 < 8
              ? IZbVtKR.set(value25 + 1, 8, value26, true)
              : IZbVtKR.set(value23 - 15 + value25, 8, value26, true);
          if (value25 < 8) {
            IZbVtKR.set(8, value23 - value25 - 1, value26, true);
          } else {
            value25 < 9
              ? IZbVtKR.set(8, 15 - value25 - 1 + 1, value26, true)
              : IZbVtKR.set(8, 15 - value25 - 1, value26, true);
          }
        }
        IZbVtKR.set(value23 - 8, 8, 1, true);
      })([...args]);
    },
    raAcwE(...args) {
      return (function (callFrame) {
        var [[IZbVtKR, _HepyC], B1rCHkx] = callFrame;
        const value23 = IZbVtKR.size;
        let value24 = -1,
          value25 = value23 - 1,
          count2 = 7,
          count3 = 0;
        for (let index2 = value23 - 1; index2 > 0; index2 -= 2) {
          if (index2 === 6) {
            index2--;
          }
          while (true) {
            for (let index3 = 0; index3 < 2; index3++)
              if (!IZbVtKR.isReserved(value25, index2 - index3)) {
                let flag = false;
                if (count3 < _HepyC.length) {
                  flag = ((_HepyC[count3] >>> count2) & 1) === 1;
                }
                IZbVtKR.set(value25, index2 - index3, flag);
                count2--;
                if (count2 === -1) {
                  count3++;
                  count2 = 7;
                }
              }
            value25 += value24;
            if (value25 < 0 || value23 <= value25) {
              value25 -= value24;
              value24 = -value24;
              break;
            }
          }
        }
      })([...args]);
    },
    ADU_XOk(...args) {
      return (function (callFrame, ...args2) {
        [[args2.a], args2.b] = callFrame;
        args2.b.KhjRpG.put(args2.a.mode.bit, 4);
        args2.b.KhjRpG.put(
          args2.a.getLength(),
          args2.b.ba6XuDZ.getCharCountIndicator(args2.a.mode, args2.b.KTgOCom),
        );
        args2.a.write(args2.b.KhjRpG);
      })([...args]);
    },
    PU1_pU(...args) {
      return (function (callFrame, ...args2) {
        [[args2[181], args2[1], args2[48]], args2.d] = callFrame;
        const value23 = new args2.d.GCnc7A();
        args2[48].forEach(
          args2.d.eMjETjY(function (...args3) {
            var value28;
            value28 = {
              get KhjRpG() {
                return value23;
              },
              get ba6XuDZ() {
                return args2.d.AdtFZgO;
              },
              get KTgOCom() {
                return args2[181];
              },
            };
            return args2.d.ftk8yDn(args3, value28);
          }),
        );
        const value24 = args2.d.mVahR0p.getSymbolTotalCodewords(args2[181]),
          value25 = args2.d.duqAd_.getTotalCodewordsCount(args2[181], args2[1]),
          value26 = (value24 - value25) * 8;
        if (value23.getLengthInBits() + 4 <= value26) {
          value23.put(0, 4);
        }
        while (value23.getLengthInBits() % 8 !== 0) value23.putBit(0);
        const value27 = (value26 - value23.getLengthInBits()) / 8;
        for (let index2 = 0; index2 < value27; index2++) value23.put(index2 % 2 ? 17 : 236, 8);
        return args2.d.e4wpOdZ(value23, args2[181], args2[1]);
      })([...args]);
    },
    TO5iebX(...args) {
      return (function (callFrame, arg1, arg2) {
        var [[B1rCHkx, pmc1q5, Pc3K7d6], yukjjsI] = callFrame;
        const value23 = yukjjsI.A7bJ0Ip.getSymbolTotalCodewords(pmc1q5),
          value24 = yukjjsI.SEa63J.getTotalCodewordsCount(pmc1q5, Pc3K7d6),
          value25 = value23 - value24,
          value26 = yukjjsI.SEa63J.getBlocksCount(pmc1q5, Pc3K7d6),
          value27 = value23 % value26,
          value28 = value26 - value27,
          value29 = Math.floor(value23 / value26),
          value30 = Math.floor(value25 / value26),
          HJAREO = value30 + 1,
          value31 = value29 - value30,
          value32 = new yukjjsI.xTgvmO(value31);
        let count2 = 0;
        const items2 = new Array(value26),
          items3 = new Array(value26);
        let count3 = 0;
        const bytes = new Uint8Array(B1rCHkx.buffer);
        for (let index2 = 0; index2 < value26; index2++) {
          const value35 = index2 < value28 ? value30 : HJAREO;
          items2[index2] = bytes.slice(count2, count2 + value35);
          items3[index2] = value32.encode(items2[index2]);
          count2 += value35;
          count3 = Math.max(count3, value35);
        }
        const bytes2 = new Uint8Array(value23);
        let count4 = 0,
          value33,
          value34;
        for (value33 = 0; value33 < count3; value33++)
          for (value34 = 0; value34 < value26; value34++)
            if (value33 < items2[value34].length) {
              bytes2[count4++] = items2[value34][value33];
            }
        for (value33 = 0; value33 < value31; value33++)
          for (value34 = 0; value34 < value26; value34++) bytes2[count4++] = items3[value34][value33];
        return bytes2;
      })([...args]);
    },
    I10NdM(...args) {
      return (function (callFrame, ...args2) {
        [[args2[-203], args2[38], args2.c, args2.d], args2[-25]] = callFrame;
        args2[-7] = undefined;
        if (Array.isArray(args2[-203])) {
          args2[-7] = args2[-25].vJrGQvN.fromArray(args2[-203]);
        } else {
          if (typeof args2[-203] === "string") {
            let value27 = args2[38];
            if (!value27) {
              const value28 = args2[-25].vJrGQvN.rawSplit(args2[-203]);
              value27 = args2[-25].xo03IQh.getBestVersionForData(value28, args2.c);
            }
            args2[-7] = args2[-25].vJrGQvN.fromString(args2[-203], value27 || 40);
          } else {
            throw new Error("Invalid data");
          }
        }
        const value23 = args2[-25].xo03IQh.getBestVersionForData(args2[-7], args2.c);
        if (!value23) {
          throw new Error("The amount of data is too big to be stored in a QR Code");
        }
        if (!args2[38]) {
          args2[38] = value23;
        } else {
          if (args2[38] < value23) {
            throw new Error(
              `
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` +
                value23 +
                ".\n",
            );
          }
        }
        const value24 = args2[-25].eM85w0(args2[38], args2.c, args2[-7]),
          value25 = args2[-25].txvwxW.getSymbolSize(args2[38]),
          value26 = new args2[-25].u7H1CU(value25);
        args2[-25].VA9zss(value26, args2[38]);
        args2[-25].BZahIN(value26);
        args2[-25].b_3oHAs(value26, args2[38]);
        args2[-25].eQnscrl(value26, args2.c, 0);
        if (args2[38] >= 7) {
          args2[-25].Se8s3X(value26, args2[38]);
        }
        args2[-25].FGUTBI4(value26, value24);
        if (isNaN(args2.d)) {
          args2.d = args2[-25].U1XhGp.getBestMask(
            value26,
            args2[-25].VIe1Tm.bind(null, value26, args2.c),
          );
        }
        args2[-25].U1XhGp.applyMask(args2.d, value26);
        args2[-25].eQnscrl(value26, args2.c, args2.d);
        return {
          modules: value26,
          version: args2[38],
          errorCorrectionLevel: args2.c,
          maskPattern: args2.d,
          segments: args2[-7],
        };
      })([...args]);
    },
    lb4BC03(...args) {
      return (function (callFrame) {
        var [[IZbVtKR, _HepyC], B1rCHkx] = callFrame;
        if (typeof IZbVtKR === "undefined" || IZbVtKR === "") {
          throw new Error("No input text");
        }
        let value23 = B1rCHkx.ST1ptQ.M,
          value24,
          value25;
        if (typeof _HepyC !== "undefined") {
          value23 = B1rCHkx.ST1ptQ.from(_HepyC.errorCorrectionLevel, B1rCHkx.ST1ptQ.M);
          value24 = B1rCHkx.ssfUTn.from(_HepyC.version);
          value25 = B1rCHkx.jQpu0rq.from(_HepyC.maskPattern);
          if (_HepyC.toSJISFunc) {
            B1rCHkx.cjghItl.setToSJISFunction(_HepyC.toSJISFunc);
          }
        }
        return B1rCHkx.X_EPVip(IZbVtKR, value24, value23, value25);
      })([...args]);
    },
  };
  if (!value10) {
    value10 = function (...args) {
      var value23;
      value23 = {
        get vJrGQvN() {
          return value22;
        },
        get xo03IQh() {
          return value19;
        },
        get txvwxW() {
          return value11;
        },
        get u7H1CU() {
          return value13;
        },
        get U1XhGp() {
          return value16;
        },
        get VIe1Tm() {
          return value6;
        },
        eM85w0(...args2) {
          return value8(...args2);
        },
        VA9zss(...args2) {
          return value2(...args2);
        },
        BZahIN(...args2) {
          return value3(...args2);
        },
        b_3oHAs(...args2) {
          return value4(...args2);
        },
        eQnscrl(...args2) {
          return value6(...args2);
        },
        Se8s3X(...args2) {
          return value5(...args2);
        },
        FGUTBI4(...args2) {
          return value7(...args2);
        },
      };
      return options2.I10NdM(args, value23);
    };
  }
  if (!value9) {
    value9 = function (...args) {
      var options3 = {
        get A7bJ0Ip() {
          return value11;
        },
        get SEa63J() {
          return value17;
        },
        get xTgvmO() {
          return value18;
        },
      };
      return options2.TO5iebX(args, options3);
    };
  }
  if (!value8) {
    value8 = function (...args) {
      var value23;
      value23 = {
        get GCnc7A() {
          return value12;
        },
        get AdtFZgO() {
          return value21;
        },
        get mVahR0p() {
          return value11;
        },
        get duqAd_() {
          return value17;
        },
        eMjETjY(...args2) {
          return helper188(...args2);
        },
        ftk8yDn(...args2) {
          return options2.ADU_XOk(...args2);
        },
        e4wpOdZ(...args2) {
          return value9(...args2);
        },
      };
      return options2.PU1_pU(args, value23);
    };
  }
  if (!value7) {
    value7 = function (...args) {
      var options3 = {};
      return options2.raAcwE(args, options3);
    };
  }
  if (!value6) {
    value6 = function (...args) {
      var value23;
      value23 = {
        get ez0GfhO() {
          return value20;
        },
      };
      return options2.yy4ZzCf(args, value23);
    };
  }
  if (!value5) {
    value5 = function (...args) {
      var value23;
      value23 = {
        get SDOVxVp() {
          return value19;
        },
      };
      return options2.zJ5kuqv(args, value23);
    };
  }
  if (!value4) {
    value4 = function (...args) {
      var value23;
      value23 = {
        get FSYqPl() {
          return value14;
        },
      };
      return options2.KhQWIg(args, value23);
    };
  }
  if (!value3) {
    value3 = function (...args) {
      var options3 = {};
      return options2.j0lqj5T(args, options3);
    };
  }
  if (!value2) {
    value2 = function (...args) {
      var value23;
      value23 = {
        get RJjQY6() {
          return value15;
        },
      };
      return options2.VlLpE1(args, value23);
    };
  }
  helper188(value10, 4);
  helper188(value9, 3);
  helper188(value8, 3);
  helper188(value7, 2);
  helper188(value6, 3);
  helper188(value5, 2);
  helper188(value4, 2);
  helper188(value3);
  helper188(value2, 2);
  if (state063) {
    return state018;
  }
  state063 = 1;
  const value11 = helper410(),
    HJAREO = helper411(),
    value12 = helper412(),
    value13 = helper413(),
    value14 = helper414(),
    value15 = helper415(),
    value16 = helper416(),
    value17 = helper417(),
    value18 = helper420(),
    value19 = helper424(),
    value20 = helper425(),
    value21 = helper423(),
    value22 = helper431();
  state018.create = helper188(function IZbVtKR(...args) {
    var value23;
    value23 = {
      get ST1ptQ() {
        return HJAREO;
      },
      get ssfUTn() {
        return value19;
      },
      get jQpu0rq() {
        return value16;
      },
      get cjghItl() {
        return value11;
      },
      X_EPVip(...args2) {
        return value10(...args2);
      },
    };
    return options2.lb4BC03(args, value23);
  }, 2);
  return state018;
}
state064 = {};
state065 = {};
state066 = void 0;
/* F9sh3Lp */
function helper433() {
  const options2 = {
    get Tgp0ar3() {
      return state066;
    },
    set Tgp0ar3(arg1) {
      state066 = arg1;
    },
    get mIue9m() {
      return state065;
    },
    iU3IWQ(...args) {
      return helper188(...args);
    },
    rYjz84(...args) {
      return (function (callFrame, ...args2) {
        [[args2[-220]], args2[1]] = callFrame;
        return [args2[-220], args2[-220]];
      })([...args]);
    },
    dy_w7qx(...args) {
      return (function (callFrame, ...args2) {
        [[args2[31]], args2[1]] = callFrame;
        if (typeof args2[31] === "number") {
          args2[31] = args2[31].toString();
        }
        if (typeof args2[31] !== "string") {
          throw new Error("Color should be defined as hex string");
        }
        let parts = args2[31].slice().replace("#", "").split("");
        if (parts.length < 3 || parts.length === 5 || parts.length > 8) {
          throw new Error("Invalid hex color: " + args2[31]);
        }
        if (parts.length === 3 || parts.length === 4) {
          parts = Array.prototype.concat.apply(
            [],
            parts.map(
              args2[1].b0ZqZ3(function (...args3) {
                var options3 = {};
                return args2[1].jxqnhJ(args3, options3);
              }),
            ),
          );
        }
        if (parts.length === 6) {
          parts.push("F", "F");
        }
        const value2 = parseInt(parts.join(""), 16);
        return {
          r: (value2 >> 24) & 255,
          g: (value2 >> 16) & 255,
          b: (value2 >> 8) & 255,
          a: value2 & 255,
          hex: "#" + parts.slice(0, 6).join(""),
        };
      })([...args]);
    },
    uGl217(...args) {
      return (function (callFrame, ...args2) {
        [[args2[11]], args2[1]] = callFrame;
        if (!args2[11]) {
          args2[11] = {};
        }
        if (!args2[11].color) {
          args2[11].color = {};
        }
        const value2 =
            typeof args2[11].margin === "undefined" || args2[11].margin === null || args2[11].margin < 0
              ? 4
              : args2[11].margin,
          value3 = args2[11].width && args2[11].width >= 21 ? args2[11].width : undefined,
          value4 = args2[11].scale || 4;
        return {
          width: value3,
          scale: value3 ? 4 : value4,
          margin: value2,
          color: {
            dark: args2[1].mHAGseM(args2[11].color.dark || "#000000ff"),
            light: args2[1].mHAGseM(args2[11].color.light || "#ffffffff"),
          },
          type: args2[11].type,
          rendererOpts: args2[11].rendererOpts || {},
        };
      })([...args]);
    },
    aGiLpxA(...args) {
      return (function (callFrame, ...args2) {
        [[args2[132], args2[-46]], args2.c] = callFrame;
        return args2[-46].width && args2[-46].width >= args2[132] + args2[-46].margin * 2
          ? args2[-46].width / (args2[132] + args2[-46].margin * 2)
          : args2[-46].scale;
      })([...args]);
    },
    PSk3YKs(...args) {
      return (function (callFrame, arg1, arg2) {
        var [[B1rCHkx, pmc1q5], Pc3K7d6] = callFrame;
        const value2 = Pc3K7d6.o1XTbew.getScale(B1rCHkx, pmc1q5);
        return Math.floor((B1rCHkx + pmc1q5.margin * 2) * value2);
      })([...args]);
    },
    _UEdoTX(...args) {
      return (function (callFrame, arg1, arg2) {
        var [[B1rCHkx, pmc1q5, Pc3K7d6], yukjjsI] = callFrame;
        const value2 = pmc1q5.modules.size,
          data2 = pmc1q5.modules.data,
          value3 = yukjjsI.U_B0XS.getScale(value2, Pc3K7d6),
          value4 = Math.floor((value2 + Pc3K7d6.margin * 2) * value3),
          value5 = Pc3K7d6.margin * value3,
          items2 = [Pc3K7d6.color.light, Pc3K7d6.color.dark];
        for (let index2 = 0; index2 < value4; index2++)
          for (let index3 = 0; index3 < value4; index3++) {
            let value6 = (index2 * value4 + index3) * 4,
              HJAREO = Pc3K7d6.color.light;
            if (
              index2 >= value5 &&
              index3 >= value5 &&
              index2 < value4 - value5 &&
              index3 < value4 - value5
            ) {
              const value7 = Math.floor((index2 - value5) / value3),
                value8 = Math.floor((index3 - value5) / value3);
              HJAREO = items2[data2[value7 * value2 + value8] ? 1 : 0];
            }
            B1rCHkx[value6++] = HJAREO.r;
            B1rCHkx[value6++] = HJAREO.g;
            B1rCHkx[value6++] = HJAREO.b;
            B1rCHkx[value6] = HJAREO.a;
          }
      })([...args]);
    },
    bhwByu(...args) {
      return (function (callFrame, arg1, arg2, arg3) {
        if (!arg3) {
          arg3 = function (...args2) {
            var options3 = {
              b0ZqZ3(...args3) {
                return Pc3K7d6._Xo82G(...args3);
              },
              jxqnhJ(...args3) {
                return Pc3K7d6.RFnmgh(...args3);
              },
            };
            return Pc3K7d6.MVN2_QP(args2, options3);
          };
        }
        var [[pmc1q5], Pc3K7d6] = callFrame;
        Pc3K7d6._Xo82G(arg3);
        pmc1q5.getOptions = Pc3K7d6._Xo82G(function IZbVtKR(...args2) {
          var options3 = {
            mHAGseM(...args3) {
              return arg3(...args3);
            },
          };
          return Pc3K7d6.YRUpFtl(args2, options3);
        });
        pmc1q5.getScale = Pc3K7d6._Xo82G(function IZbVtKR(...args2) {
          var options3 = {};
          return Pc3K7d6.F6UCCmE(args2, options3);
        }, 2);
        pmc1q5.getImageWidth = Pc3K7d6._Xo82G(function IZbVtKR(...args2) {
          var value2;
          value2 = {
            get o1XTbew() {
              return pmc1q5;
            },
          };
          return Pc3K7d6.nBuUP6(args2, value2);
        }, 2);
        pmc1q5.qrToImageData = Pc3K7d6._Xo82G(function IZbVtKR(...args2) {
          var options3 = {
            get U_B0XS() {
              return pmc1q5;
            },
          };
          return Pc3K7d6.knmD2o(args2, options3);
        }, 3);
      })([...args]);
    },
  };
  if (state066) {
    return state065;
  }
  state066 = 1;
  helper188(function (...args) {
    var value2;
    value2 = {
      _Xo82G(...args2) {
        return helper188(...args2);
      },
      RFnmgh(...args2) {
        return options2.rYjz84(...args2);
      },
      MVN2_QP(...args2) {
        return options2.dy_w7qx(...args2);
      },
      YRUpFtl(...args2) {
        return options2.uGl217(...args2);
      },
      F6UCCmE(...args2) {
        return options2.aGiLpxA(...args2);
      },
      nBuUP6(...args2) {
        return options2.PSk3YKs(...args2);
      },
      knmD2o(...args2) {
        return options2._UEdoTX(...args2);
      },
    };
    return options2.bhwByu(args, value2);
  })(state065);
  return state065;
}
state067 = void 0;
/* W2ElxjN */
function helper434() {
  const options2 = {
    get wuyz3W4() {
      return state067;
    },
    set wuyz3W4(arg1) {
      state067 = arg1;
    },
    get lRUId8() {
      return state064;
    },
    ICMJRmU(...args) {
      return helper188(...args);
    },
    ndOhZJ(...args) {
      return helper433(...args);
    },
    P2IFDE(...args) {
      return (function (callFrame, arg1, arg2) {
        var [[B1rCHkx, pmc1q5, Pc3K7d6], zLFzliq] = callFrame;
        B1rCHkx.clearRect(0, 0, pmc1q5.width, pmc1q5.height);
        if (!pmc1q5.style) {
          pmc1q5.style = {};
        }
        pmc1q5.height = Pc3K7d6;
        pmc1q5.width = Pc3K7d6;
        pmc1q5.style.height = Pc3K7d6 + "px";
        pmc1q5.style.width = Pc3K7d6 + "px";
      })([...args]);
    },
    DAOvR5(...args) {
      return (function (callFrame) {
        var [[], IZbVtKR] = callFrame;
        try {
          return document.createElement("canvas");
        } catch (error2) {
          throw new Error("You need to specify a canvas element");
        }
      })([...args]);
    },
    hn74Q3(...args) {
      return (function (callFrame, ...args2) {
        [[args2[116], args2.c, args2.d], args2.e] = callFrame;
        args2[56] = args2.d;
        args2[5] = args2.c;
        if (typeof args2[56] === "undefined" && (!args2.c || !args2.c.getContext)) {
          args2[56] = args2.c;
          args2.c = undefined;
        }
        if (!args2.c) {
          args2[5] = args2.e.D8FWDpF();
        }
        args2[56] = args2.e.C1OYDpE.getOptions(args2[56]);
        const value2 = args2.e.C1OYDpE.getImageWidth(args2[116].modules.size, args2[56]),
          context2 = args2[5].getContext("2d"),
          value3 = context2.createImageData(value2, value2);
        args2.e.C1OYDpE.qrToImageData(value3.data, args2[116], args2[56]);
        args2.e.unsHP92(context2, args2[5], value2);
        context2.putImageData(value3, 0, 0);
        return args2[5];
      })([...args]);
    },
    g1VVoC5(...args) {
      return (function (callFrame, arg1, arg2) {
        var [[B1rCHkx, pmc1q5, Pc3K7d6], zLFzliq] = callFrame;
        let value2 = Pc3K7d6;
        if (typeof value2 === "undefined" && (!pmc1q5 || !pmc1q5.getContext)) {
          value2 = pmc1q5;
          pmc1q5 = undefined;
        }
        if (!value2) {
          value2 = {};
        }
        const value3 = zLFzliq.drcBJY.render(B1rCHkx, pmc1q5, value2),
          value4 = value2.type || "image/png",
          value5 = value2.rendererOpts || {};
        return value3.toDataURL(value4, value5.quality);
      })([...args]);
    },
    fn6Ggd(...args) {
      return (function (callFrame, ...args2) {
        [[args2.d], args2.e] = callFrame;
        args2.e.Af9YAj(Pc3K7d6, 3);
        const value2 = args2.e.guG4cwp();
        function Pc3K7d6(...args3) {
          var options3 = {};
          return args2.e.IxLNckd(args3, options3);
        }
        function zLFzliq(...args3) {
          var options3 = {};
          return args2.e.XvCTqC(args3, options3);
        }
        args2.d.render = args2.e.Af9YAj(function _HepyC(...args3) {
          var value3;
          value3 = {
            get C1OYDpE() {
              return value2;
            },
            D8FWDpF(...args4) {
              return zLFzliq(...args4);
            },
            unsHP92(...args4) {
              return Pc3K7d6(...args4);
            },
          };
          return args2.e.t0uORs(args3, value3);
        }, 3);
        args2.d.renderToDataURL = args2.e.Af9YAj(function _HepyC(...args3) {
          var options3 = {
            get drcBJY() {
              return args2.d;
            },
          };
          return args2.e.xBhh9q(args3, options3);
        }, 3);
      })([...args]);
    },
  };
  if (state067) {
    return state064;
  }
  state067 = 1;
  helper188(function (...args) {
    var value2;
    value2 = {
      Af9YAj(...args2) {
        return helper188(...args2);
      },
      guG4cwp(...args2) {
        return helper433(...args2);
      },
      IxLNckd(...args2) {
        return options2.P2IFDE(...args2);
      },
      XvCTqC(...args2) {
        return options2.DAOvR5(...args2);
      },
      t0uORs(...args2) {
        return options2.hn74Q3(...args2);
      },
      xBhh9q(...args2) {
        return options2.g1VVoC5(...args2);
      },
    };
    return options2.fn6Ggd(args, value2);
  })(state064);
  return state064;
}
state068 = {};
state069 = void 0;
/* Czqc91F */
function helper435() {
  const options2 = {
    get YkJ66A() {
      return state069;
    },
    set YkJ66A(arg1) {
      state069 = arg1;
    },
    get v9jhqL() {
      return state068;
    },
    set v9jhqL(arg1) {
      state068 = arg1;
    },
    iYPbFc(...args) {
      return helper188(...args);
    },
    IQ2wFFc(...args) {
      return helper433(...args);
    },
    IFcWhkK(...args) {
      return (function (callFrame, arg1, arg2) {
        var [[B1rCHkx, pmc1q5], Pc3K7d6] = callFrame;
        const value3 = B1rCHkx.a / 255,
          value4 = pmc1q5 + '="' + B1rCHkx.hex + '"';
        return value3 < 1
          ? value4 + " " + pmc1q5 + '-opacity="' + value3.toFixed(2).slice(1) + '"'
          : value4;
      })([...args]);
    },
    fznWy9(...args) {
      return (function (callFrame) {
        var [[IZbVtKR, _HepyC, B1rCHkx], pmc1q5] = callFrame;
        let value3 = IZbVtKR + _HepyC;
        if (typeof B1rCHkx !== "undefined") {
          value3 += " " + B1rCHkx;
        }
        return value3;
      })([...args]);
    },
    O6zWb2f(...args) {
      return (function (callFrame, ...args2) {
        [[args2.a, args2[1], args2[-141]], args2[3]] = callFrame;
        args2[4] = "";
        args2[65] = 0;
        args2[-51] = false;
        args2[7] = 0;
        for (let index2 = 0; index2 < args2.a.length; index2++) {
          const value3 = Math.floor(index2 % args2[1]),
            value4 = Math.floor(index2 / args2[1]);
          if (!value3 && !args2[-51]) {
            args2[-51] = true;
          }
          if (args2.a[index2]) {
            args2[7]++;
            if (!(index2 > 0 && value3 > 0 && args2.a[index2 - 1])) {
              args2[4] += args2[-51]
                ? args2[3].FTVyHt("M", value3 + args2[-141], 0.5 + value4 + args2[-141])
                : args2[3].FTVyHt("m", args2[65], 0);
              args2[65] = 0;
              args2[-51] = false;
            }
            if (!(value3 + 1 < args2[1] && args2.a[index2 + 1])) {
              args2[4] += args2[3].FTVyHt("h", args2[7]);
              args2[7] = 0;
            }
          } else {
            args2[65]++;
          }
        }
        return args2[4];
      })([...args]);
    },
    wkYd1sd(...args) {
      return (function (callFrame, arg1, arg2) {
        var [[B1rCHkx, pmc1q5, Pc3K7d6], yukjjsI] = callFrame;
        const value3 = yukjjsI.syTEgW.getOptions(pmc1q5),
          value4 = B1rCHkx.modules.size,
          data2 = B1rCHkx.modules.data,
          value5 = value4 + value3.margin * 2,
          value6 = !value3.color.light.a
            ? ""
            : "<path " +
              yukjjsI._yP1JGp(value3.color.light, "fill") +
              ' d="M0 0h' +
              value5 +
              "v" +
              value5 +
              'H0z"/>',
          value7 =
            "<path " +
            yukjjsI._yP1JGp(value3.color.dark, "stroke") +
            ' d="' +
            yukjjsI.s1SyJuY(data2, value4, value3.margin) +
            '"/>',
          value8 = 'viewBox="0 0 ' + value5 + " " + value5 + '"',
          value9 = !value3.width ? "" : 'width="' + value3.width + '" height="' + value3.width + '" ',
          value10 =
            '<svg xmlns="http://www.w3.org/2000/svg" ' +
            value9 +
            value8 +
            ' shape-rendering="crispEdges">' +
            value6 +
            value7 +
            "</svg>\n";
        if (typeof Pc3K7d6 === "function") {
          Pc3K7d6(null, value10);
        }
        return value10;
      })([...args]);
    },
  };
  helper188(yukjjsI, 3);
  helper188(zLFzliq, 3);
  helper188(Pc3K7d6, 2);
  if (state069) {
    return state068;
  }
  state069 = 1;
  const value2 = helper433();
  function Pc3K7d6(...args) {
    var options3 = {};
    return options2.IFcWhkK(args, options3);
  }
  function zLFzliq(...args) {
    var value3;
    value3 = {};
    return options2.fznWy9(args, value3);
  }
  function yukjjsI(...args) {
    var value3;
    value3 = {
      FTVyHt(...args2) {
        return zLFzliq(...args2);
      },
    };
    return options2.O6zWb2f(args, value3);
  }
  state068.render = helper188(function _HepyC(...args) {
    var value3;
    value3 = {
      get syTEgW() {
        return value2;
      },
      _yP1JGp(...args2) {
        return Pc3K7d6(...args2);
      },
      s1SyJuY(...args2) {
        return yukjjsI(...args2);
      },
    };
    return options2.wkYd1sd(args, value3);
  }, 3);
  return state068;
}
state070 = void 0;
/* afqH9H */
function helper436() {
  var value2;
  const options2 = {
    get kast5e() {
      return state070;
    },
    set kast5e(arg1) {
      state070 = arg1;
    },
    get kJUGVjR() {
      return state015;
    },
    set kJUGVjR(arg1) {
      state015 = arg1;
    },
    AWyUvk(...args) {
      return helper409(...args);
    },
    f_rB8_x(...args) {
      return helper432(...args);
    },
    rYwQ2XP(...args) {
      return helper434(...args);
    },
    DpXaFt7(...args) {
      return helper435(...args);
    },
    _sHdPLu(...args) {
      return helper188(...args);
    },
    xrsAyW(...args) {
      return (function (callFrame) {
        var [[IZbVtKR, _HepyC], B1rCHkx] = callFrame;
        try {
          const value7 = B1rCHkx.hv_UKw.create(B1rCHkx.RJ50y1, B1rCHkx.Fp0awdM);
          IZbVtKR(B1rCHkx.mgALHh(value7, B1rCHkx.wmawbxB, B1rCHkx.Fp0awdM));
        } catch (error2) {
          _HepyC(error2);
        }
      })([...args]);
    },
    iYWpHx2(...args) {
      return (function (callFrame, arg1, arg2) {
        var [[B1rCHkx, pmc1q5, Pc3K7d6], zLFzliq] = callFrame;
        return zLFzliq.EDtnCN.render(B1rCHkx, Pc3K7d6);
      })([...args]);
    },
  };
  if (!value2) {
    value2 = function (arg1, arg2, arg3, arg4, arg5) {
      const value7 = [].slice.call(arguments, 1),
        length2 = value7.length,
        value8 = typeof value7[length2 - 1] === "function";
      if (!value8 && !value3()) {
        throw new Error("Callback required as last argument");
      }
      if (value8) {
        if (length2 < 2) {
          throw new Error("Too few arguments provided");
        }
        if (length2 === 2) {
          arg5 = arg3;
          arg3 = arg2;
          arg2 = arg4 = undefined;
        } else {
          if (length2 === 3) {
            arg2.getContext && typeof arg5 === "undefined"
              ? ((arg5 = arg4), (arg4 = undefined))
              : ((arg5 = arg4), (arg4 = arg3), (arg3 = arg2), (arg2 = undefined));
          }
        }
      } else {
        if (length2 < 1) {
          throw new Error("Too few arguments provided");
        }
        if (length2 === 1) {
          arg3 = arg2;
          arg2 = arg4 = undefined;
        } else {
          if (length2 === 2 && !arg2.getContext) {
            arg4 = arg3;
            arg3 = arg2;
            arg2 = undefined;
          }
        }
        return new Promise(
          helper188(function (...args) {
            var value9;
            value9 = {
              get hv_UKw() {
                return value4;
              },
              get RJ50y1() {
                return arg3;
              },
              get Fp0awdM() {
                return arg4;
              },
              get wmawbxB() {
                return arg2;
              },
              mgALHh(...args2) {
                return arg1(...args2);
              },
            };
            return options2.xrsAyW(args, value9);
          }, 2),
        );
      }
      try {
        const value9 = value4.create(arg3, arg4);
        arg5(null, arg1(value9, arg2, arg4));
      } catch (error2) {
        arg5(error2);
      }
    };
  }
  if (state070) {
    return state015;
  }
  state070 = 1;
  const value3 = helper409(),
    value4 = helper432(),
    value5 = helper434(),
    value6 = helper435();
  state015.create = value4.create;
  state015.toCanvas = value2.bind(null, value5.render);
  state015.toDataURL = value2.bind(null, value5.renderToDataURL);
  state015.toString = value2.bind(
    null,
    helper188(function (...args) {
      var value7;
      value7 = {
        get EDtnCN() {
          return value6;
        },
      };
      return options2.iYWpHx2(args, value7);
    }, 3),
  );
  return state015;
}
state071 = helper436();
state072 = helper408(state071);
/* bzI6ANH → nexusOnTop */
async function nexusOnTop(
  request2,
  getValue2,
  setValue2,
  addStyle,
  onValueChange,
  listValues2,
  registerMenu,
  baseUrl,
  scriptInfo,
  cookieApi,
) {
  if (!request2) {
    throw new Error("GM_xmlhttpRequest missing");
  }
  setApiBase(baseUrl);
  helper238();
  const value2 = detectConflicts();
  if (value2.length > 0) {
    const value4 = value2
      .map((item) => {
        return "- " + item;
      })
      .join("\n");
    alert(
      "" +
        config.BRAND_NAME +
        ": Detected other userscripts that may conflict:\n\n" +
        value4 +
        "\n\nPlease disable them to ensure proper functionality.",
    );
    return;
  }
  let value3 = null;
  try {
    value3 = await loginWithCache(
      {
        platform: "edgenuity",
        noModule: true,
        isEdgenuityNova: false,
        isEdmentumSlide: false,
      },
      request2,
      getValue2,
      setValue2,
      registerMenu,
    );
  } catch (error2) {
    console.error("" + config.BRAND_NAME + ": Authentication failed", error2);
    alert(
      "" +
        config.BRAND_NAME +
        ": Authentication failed. Please ensure you are logged in to Edgenuity and try again.",
    );
    throw error2;
  }
  console.log("" + config.BRAND_NAME + ": Module injected.");
  SharedState.getInstance().set("reviewSaveEnabled", value3?.reviewSaveEnabled !== false);
  if (window.location.href.includes("Player/Error/Duplicate")) {
    return window.history.back();
  }
  try {
    const value4 = helper216("edgenuity", {
        getValue: getValue2,
        setValue: setValue2,
        listValues: listValues2,
        addValueChangeListener: onValueChange,
      }),
      context2 = {
        GM_xmlhttpRequest: request2,
        GM_getValue: value4.GM_getValue,
        GM_setValue: value4.GM_setValue,
        GM_addStyle: addStyle,
        GM_addValueChangeListener: value4.GM_addValueChangeListener,
        GM_listValues: value4.GM_listValues,
        GM_registerMenuCommand: registerMenu,
        GM_info: scriptInfo,
        GM_cookie: cookieApi,
        baseURL: baseUrl,
        customBackend: request2.customBackend,
      };
    helper197();
    helper200(context2);
    SharedState.getInstance().set(
      "inactivityTimeout",
      setTimeout(() => {
        if (helper201(context2, "preventLogoutFeature")) {
          return window.location.reload();
        }
      }, 120000),
    );
    const observer = new MutationObserver(() => {
      helper240(context2);
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
    Object.entries(defaultSettings).forEach(([arg1, arg2]) => {
      if (context2.GM_getValue(arg1) === undefined) {
        context2.GM_setValue(arg1, arg2);
      }
    });
    loadIcons();
    await loadTheme(context2);
    await mountMenu(context2, value3, "edgenuity");
    helper221();
    helper224();
    const handler = (arg1) => {
      const value5 = "http://127.0.0.1:4181/admin",
        dashboardUrlDisplayElement = document.getElementById("dashboardUrlDisplay");
      if (dashboardUrlDisplayElement) {
        dashboardUrlDisplayElement.textContent = value5;
      }
      const dashboardMnemonicDisplayElement = document.getElementById("dashboardMnemonicDisplay");
      if (dashboardMnemonicDisplayElement) {
        dashboardMnemonicDisplayElement.textContent = arg1.join(" ");
      }
      const dashboardQrCodeElement = document.getElementById("dashboardQrCode");
      if (dashboardQrCodeElement) {
        setTimeout(() => {
          state072
            .toCanvas(
              dashboardQrCodeElement,
              "http://127.0.0.1:4181/admin?key=" + encodeURIComponent(arg1.join(" ")),
              {
                width: 160,
                margin: 1,
                color: {
                  dark: "#ffffff",
                  light: "#00000000",
                },
              },
            )
            .catch(() => {});
        }, 0);
      }
    };
    document.addEventListener("nexus:showMnemonic", () => {
      handler(helper392(context2));
    });
    document.addEventListener("nexus:regenerateMnemonic", () => {
      handler(helper393(context2));
    });
    if (context2.GM_getValue("firstRun", true)) {
      context2.GM_setValue("firstRun", false);
      const overlayElement = document.getElementById("nexus-overlay"),
        HJAREO = document.getElementById("nexus-menu");
      overlayElement.style.display = "block";
      HJAREO.style.display = "flex";
      HJAREO.style.opacity = "0";
      void overlayElement.offsetWidth;
      overlayElement.style.opacity = "1";
      (0, globalThis.requestAnimationFrame)(() => {
        document.querySelector('.preset-btn[data-preset="balanced"]')?.click();
      });
      setTimeout(() => {
        overlayElement.style.opacity = "0";
        HJAREO.style.opacity = "1";
        showModal(
          "Welcome to Nexus!",
          "Thank you for installing Nexus! We've automatically configured the recommended settings for you. \u2764\uFE0F",
          [
            {
              text: "Got it!",
              color: "success",
              onClick: () => {
                document.getElementById("nexusmodal").classList.remove("modal--show");
                if (window.location.href.includes("student.edgenuity")) {
                  showToast("Click on a class to get started! \uD83D\uDE80", 5000);
                }
              },
            },
          ],
        );
      }, 1800);
      setTimeout(() => {
        overlayElement.style.display = "none";
      }, 2600);
    }
    helper281(context2);
    helper407(context2, (arg1) => {
      if (arg1 === "pause") {
        handler2(true);
      } else {
        if (arg1 === "resume") {
          handler2(false);
        } else {
          if (arg1 === "stop") {
            handler2(true);
            showToast("\uD83D\uDED1 Stopped remotely via dashboard", 4000);
          } else {
            if (arg1 === "reload") {
              showToast("\uD83D\uDD04 Reloading page remotely...", 2000);
              setTimeout(() => {
                return window.location.reload();
              }, 1500);
            }
          }
        }
      }
    });
    let flag = false;
    const handler2 = (arg1) => {
        flag = arg1;
        SharedState.getInstance().set("nexusPaused", arg1);
        const nexusPauseBtnElement = document.getElementById("nexusPauseBtn");
        if (nexusPauseBtnElement) {
          nexusPauseBtnElement.textContent = arg1 ? "\u25B6 Resume All" : "\u23F8 Pause All";
          nexusPauseBtnElement.classList.toggle("config-btn-success", arg1);
        }
        showToast(arg1 ? "\u23F8 All automation paused" : "\u25B6 Automation resumed", 2500);
      },
      settingsElement = document.getElementById("settings");
    if (settingsElement) {
      const divElement = document.createElement("div");
      divElement.className = "settings-section";
      divElement.innerHTML = `
        <div class="settings-section-header">
          <i class="fas fa-bolt"></i>
          <span>Quick Actions</span>
        </div>
        <div class="settings-section-content">
          <div style="display:flex;gap:8px;">
            <button id="nexusPauseBtn" class="config-btn" style="flex:1;"
              title="Suspend all automation without disabling individual features">
              ⏸ Pause All
            </button>
            <button id="nexusResetBtn" class="config-btn config-btn-danger" style="flex:1;"
              title="Set every setting to off / 0, including Discord">
              ↺ Reset All
            </button>
          </div>
        </div>
      `;
      settingsElement.insertBefore(divElement, settingsElement.firstChild);
      document.getElementById("nexusPauseBtn").addEventListener("click", () => {
        handler2(!flag);
      });
      document.getElementById("nexusResetBtn").addEventListener("click", () => {
        showModal(
          "Reset All Settings",
          "This will set every feature, delay, and other settings to off / 0. This cannot be undone.",
          [
            {
              text: "Cancel",
              color: "secondary",
              onClick: () => {
                document.getElementById("nexusmodal")?.classList.remove("modal--show");
              },
            },
            {
              text: "Reset Everything",
              color: "danger",
              onClick: () => {
                document.getElementById("nexusmodal")?.classList.remove("modal--show");
                const handler3 = (arg1, arg2) => {
                    const element2 = document.getElementById(arg1);
                    if (!element2) {
                      return;
                    }
                    if (element2.classList.contains("feature")) {
                      element2.classList.toggle("on", !!arg2);
                    } else {
                      if (
                        element2 instanceof HTMLInputElement &&
                        (element2.type === "checkbox" || element2.type === "radio")
                      ) {
                        element2.checked = !!arg2;
                      } else {
                        if (
                          element2 instanceof HTMLInputElement ||
                          element2 instanceof globalThis.HTMLSelectElement
                        ) {
                          element2.value = String(arg2);
                        }
                      }
                    }
                  },
                  options2 = {
                    autoAdvanceFeature: false,
                    autoSubmitFeature: false,
                    autoNotesFeature: false,
                    autoAssessmentFeature: false,
                    autoAssignmentFeature: false,
                    autoWriteFeature: false,
                    autoInstructionFeature: false,
                    autoProjectFeature: false,
                    skipLanguageFeature: false,
                    videoControlsFeature: false,
                    preventLogoutFeature: false,
                    censorPrivateInfoFeature: false,
                    discordLoggingFeature: false,
                    dashboardRelayFeature: false,
                    autoAdvanceSkipLocked: false,
                    autoAdvanceMuteVideos: false,
                    autoAdvanceShowTimer: false,
                    autoAdvanceAssessmentsOnly: false,
                    autoAdvanceDelayActivityType: "default",
                    autoAdvanceMinDelay: "0",
                    autoAdvanceMaxDelay: "0",
                    autoAdvanceMinDelayTime: "sec",
                    autoAdvanceMaxDelayTime: "sec",
                    "autoAdvanceMinDelay-default": "0",
                    "autoAdvanceMaxDelay-default": "0",
                    "autoAdvanceMinDelayTime-default": "sec",
                    "autoAdvanceMaxDelayTime-default": "sec",
                    "autoAdvanceMinDelay-assignment": "0",
                    "autoAdvanceMaxDelay-assignment": "0",
                    "autoAdvanceMinDelayTime-assignment": "sec",
                    "autoAdvanceMaxDelayTime-assignment": "sec",
                    "autoAdvanceMinDelay-ungraded": "0",
                    "autoAdvanceMaxDelay-ungraded": "0",
                    "autoAdvanceMinDelayTime-ungraded": "sec",
                    "autoAdvanceMaxDelayTime-ungraded": "sec",
                    autoSubmitDelayActivityType: "quiz",
                    autoSubmitMinDelay: "0",
                    autoSubmitMaxDelay: "0",
                    autoSubmitMinDelayTime: "sec",
                    autoSubmitMaxDelayTime: "sec",
                    "autoSubmitMinDelay-quiz": "0",
                    "autoSubmitMaxDelay-quiz": "0",
                    "autoSubmitMinDelayTime-quiz": "sec",
                    "autoSubmitMaxDelayTime-quiz": "sec",
                    "autoSubmitMinDelay-test": "0",
                    "autoSubmitMaxDelay-test": "0",
                    "autoSubmitMinDelayTime-test": "sec",
                    "autoSubmitMaxDelayTime-test": "sec",
                    "autoSubmitMinDelay-exam": "0",
                    "autoSubmitMaxDelay-exam": "0",
                    "autoSubmitMinDelayTime-exam": "sec",
                    "autoSubmitMaxDelayTime-exam": "sec",
                    "autoSubmitMinDelay-writing": "0",
                    "autoSubmitMaxDelay-writing": "0",
                    "autoSubmitMinDelayTime-writing": "sec",
                    "autoSubmitMaxDelayTime-writing": "sec",
                    "autoSubmitMinDelay-language": "0",
                    "autoSubmitMaxDelay-language": "0",
                    "autoSubmitMinDelayTime-language": "sec",
                    "autoSubmitMaxDelayTime-language": "sec",
                    "autoSubmitMinDelay-project": "0",
                    "autoSubmitMaxDelay-project": "0",
                    "autoSubmitMinDelayTime-project": "sec",
                    "autoSubmitMaxDelayTime-project": "sec",
                    "autoSubmitMinDelay-vocabulary": "0",
                    "autoSubmitMaxDelay-vocabulary": "0",
                    "autoSubmitMinDelayTime-vocabulary": "sec",
                    "autoSubmitMinDelay-instruction": "0",
                    "autoSubmitMaxDelay-instruction": "0",
                    "autoSubmitMinDelayTime-instruction": "sec",
                    "autoSubmitMaxDelayTime-instruction": "sec",
                    "autoSubmitMinDelay-assignment": "0",
                    "autoSubmitMaxDelay-assignment": "0",
                    "autoSubmitMinDelayTime-assignment": "sec",
                    "autoSubmitMaxDelayTime-assignment": "sec",
                    autoAssessmentMinGradeRange: "0%",
                    autoAssessmentMaxGradeRange: "0%",
                    autoAssessmentGuessUnknown: "disabled",
                    autoAssignmentGuessUnknown: "disabled",
                    skipLanguageSpeaking: "disabled",
                    videoControlsSkipper: "disabled",
                    videoControlsSpeed: "100%",
                    autoWriteAiMethod: "aionly",
                    autoWriteOnlineContentMethod: "keywords",
                    autoProjectMethod: "corruptedFile",
                    discordWebhookUrl: "",
                    discordWebhookUsername: "",
                    discordPingUserId: "",
                  };
                Object.entries(options2).forEach(([arg1, arg2]) => {
                  context2.GM_setValue(arg1, arg2);
                  handler3(arg1, arg2);
                });
                const discordWebhookUrlElement = document.getElementById("discordWebhookUrl");
                if (discordWebhookUrlElement) {
                  discordWebhookUrlElement.value = "";
                }
                showToast("\u2705 All settings reset", 3000);
              },
            },
          ],
        );
      });
    }
    helper364(context2);
    helper362(context2);
    handleNovaMessages(context2);
    handleLearnosity(context2);
    helper236(context2);
    // Original LockdownBrowser launch-page branch, recovered from nexusOnTop.
    if (window.location.href.includes("LockdownBrowser/Launch")) {
      if (scriptInfo && scriptInfo.script.isNative) {
        showToast("Proctorio detected, bypassing...", 4500);
        const beginButton = document.querySelector('rds-button.button.begin[type="primary"]');
        const agreeButton = document.querySelector("div.test_start_button.agree_button");
        const button = agreeButton || beginButton;
        if (button) {
          const interval = setInterval(() => {
            if (!button.hasAttribute("disabled")) {
              clearInterval(interval);
              button.click();
            }
          }, 100);
        }
        return;
      }
      showModal("Proctorio Detected", "The proctor bypass is available for purchase as a separate addon on our website. If you already have it, make sure to follow the bypass-specific installation instructions on the website.", [{
        text: "Okay!", color: "success",
        onClick: () => document.getElementById("nexusmodal").classList.remove("modal--show"),
      }]);
    }
    const items2 = [
      {
        id: "autoAdvanceFeature",
        fn: () => {
          return helper349(context2);
        },
      },
      {
        fn: () => {
          return helper319(context2);
        },
        alwaysRun: true,
      },
      {
        id: "autoWriteFeature",
        fn: () => {
          return handleWriting(context2);
        },
      },
      {
        id: "autoNotesFeature",
        fn: () => {
          return generateNotes(context2);
        },
      },
      {
        id: "autoInstructionFeature",
        fn: () => {
          return helper286(context2);
        },
      },
      {
        id: "autoProjectFeature",
        fn: () => {
          return helper290(context2);
        },
      },
      {
        fn: () => {
          return helper291();
        },
        alwaysRun: true,
      },
      {
        id: "skipLanguageFeature",
        fn: () => {
          return handleSpeakingActivity(context2);
        },
      },
      {
        id: "videoControlsFeature",
        fn: () => {
          return helper296(context2);
        },
      },
      {
        id: "preventLogoutFeature",
        fn: () => {
          return helper241(context2);
        },
      },
      {
        id: "censorPrivateInfoFeature",
        fn: () => {
          return helper297();
        },
      },
      {
        fn: () => {
          return helper369(context2);
        },
        alwaysRun: true,
      },
      {
        fn: () => {
          return helper371();
        },
        alwaysRun: true,
      },
      {
        fn: () => {
          return handleCourseMap();
        },
        alwaysRun: true,
      },
    ];
    workerInterval(() => {
      if (flag) {
        return;
      }
      items2.forEach((item) => {
        if (!(item.alwaysRun || helper201(context2, item.id))) {
          return;
        }
        try {
          item.fn();
        } catch (error2) {
          if (!(error2 instanceof globalThis.DOMException && error2.name === "SecurityError")) {
            console.error("" + config.BRAND_NAME + ": Loop feature error", error2);
          }
        }
      });
    }, 1000);
  } catch (error2) {
    error2 instanceof globalThis.DOMException && error2.name === "SecurityError"
      ? 0
      : console.error("" + config.BRAND_NAME + ": Catch-all error", error2);
  }
}
export { nexusOnTop };
