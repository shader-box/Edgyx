import {mountEdgyx,renderEdgyxToast} from "./edgyx-panel.js";
import { createRequestError, formatRequestError } from "./request-errors.js";
import { setAnswerFieldValue, selectAnswerInput, editorHtmlFromText } from "./answer-fields.js";
import { createAccountLookups } from "./account-lookups.js";
/**
 * Static review of the downloaded module-edmentum.js.
 * Reconstructed names are inferred. See README.md for exclusions and verification.
 * Readable source with recovered browser adapters and service configuration.
 */
function helper015(arg1, arg2, arg3) {
  switch (arg1) {
    case "MYsXcm":
      return arg2 * arg3;
  }
}
function helper017() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  if (cCJbmHh.hROyT7G.hasShownWarning) {
    return;
  }
  cCJbmHh.hROyT7G.hasShownWarning = true;
  cCJbmHh.hROyT7G.ctx.GM_setValue(cCJbmHh.uCBFdJq, true);
  window.removeEventListener("blur", cCJbmHh.hROyT7G.onBlur);
  setTimeout(function (...args) {
    var options2 = {
      qJctoDg(...args2) {
        return cCJbmHh.HOF6S47(...args2);
      },
      o5XiLYG(...args2) {
        return cCJbmHh.Xp7F8h(...args2);
      },
    };
    return cCJbmHh.ycUMMJ(args, options2);
  }, 300);
}
function helper018() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  cCJbmHh.qJctoDg(
    "Stay Focused",
    "Nexus works better when this window is focused and in view. Minimizing or switching tabs may affect automation features.",
    [
      {
        text: "Got it",
        onClick: function (...response) {
          var options2 = {};
          return cCJbmHh.o5XiLYG(response, options2);
        },
        color: "info",
      },
    ],
  );
}
function helper019() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  const nexusmodalElement = document.getElementById("nexusmodal");
  if (nexusmodalElement) {
    nexusmodalElement.classList.remove("modal--show");
  }
}
function helper020() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  const divElement = document.createElement("div");
  divElement.textContent = cCJbmHh;
  return divElement.innerHTML;
}
function helper021() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  const value2 = kxCpux.xfk6mg.GM_getValue(cCJbmHh, false);
  kxCpux.byYxDF.push("  " + cCJbmHh + ": " + (value2 ? "ON" : "OFF"));
}
function helper022() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  return (
    "[" + cCJbmHh.timestamp.toISOString() + "] [" + cCJbmHh.type.toUpperCase() + "] " + cCJbmHh.message
  );
}
async function helper023() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  const value2 = cCJbmHh.XH3x_FN.generateDebugReport();
  try {
    await navigator.clipboard.writeText(value2);
    cCJbmHh.KtXxoaC.classList.add("copied");
    cCJbmHh.KtXxoaC.innerHTML = '<i class="fas fa-check"></i> Copied!';
    cCJbmHh.HgbO9f("Debug info copied to clipboard", 3000);
    setTimeout(function (...args) {
      var options2 = {
        get Z1anNpC() {
          return cCJbmHh.KtXxoaC;
        },
        set Z1anNpC(arg1) {
          cCJbmHh.KtXxoaC = arg1;
        },
      };
      return cCJbmHh.yQKuyq(args, options2);
    }, 2000);
  } catch {
    const textareaElement = document.createElement("textarea");
    textareaElement.value = value2;
    document.body.appendChild(textareaElement);
    textareaElement.select();
    document.execCommand("copy");
    document.body.removeChild(textareaElement);
    cCJbmHh.HgbO9f("Debug info copied to clipboard", 3000);
  }
}
function helper024() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  cCJbmHh.Z1anNpC.classList.remove("copied");
  cCJbmHh.Z1anNpC.innerHTML = '<i class="fas fa-copy"></i> Copy Debug Info';
}
function helper025() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  const value2 = cCJbmHh.timestamp.toLocaleTimeString("en-US", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  return (
    '\n            <div class="debug-log-entry log-' +
    cCJbmHh.type +
    '">\n              <span class="debug-log-time">' +
    value2 +
    "</span>\n              " +
    kxCpux.dvPHTT8.escapeHtml(cCJbmHh.message) +
    "\n            </div>\n          "
  );
}
function helper026() {
  "use strict";

  var [[], cCJbmHh] = arguments;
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
function helper027() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  kxCpux.L8ZqUhx.unshift({
    type: "error",
    message: "Unhandled Promise: " + cCJbmHh.reason,
    timestamp: new Date(),
  });
  kxCpux.st9Y1v.updateConsoleOutput();
}
function helper028() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  kxCpux.Zokwh3.unshift({
    type: "error",
    message: "" + cCJbmHh.message + " at " + cCJbmHh.filename + ":" + cCJbmHh.lineno,
    timestamp: new Date(),
  });
  kxCpux.BmMBZhN.updateConsoleOutput();
}
function helper029() {
  "use strict";

  var [[...cCJbmHh], kxCpux] = arguments;
  kxCpux.LL7YYn3.originalConsole.info(...cCJbmHh);
  kxCpux.cAW7oqD("info", cCJbmHh);
}
function helper030() {
  "use strict";

  var [[...cCJbmHh], kxCpux] = arguments;
  kxCpux.XgpeNS.originalConsole.warn(...cCJbmHh);
  kxCpux.O0ri5I4("warn", cCJbmHh);
}
function helper031() {
  "use strict";

  var [[...cCJbmHh], kxCpux] = arguments;
  kxCpux.KzjMNk.originalConsole.error(...cCJbmHh);
  kxCpux.O0p550("error", cCJbmHh);
}
function helper032() {
  "use strict";

  var [[...cCJbmHh], kxCpux] = arguments;
  kxCpux.MWb7EH.originalConsole.log(...cCJbmHh);
  kxCpux.A0MTy7p("log", cCJbmHh);
}
function helper033() {
  "use strict";

  var [[cCJbmHh, kxCpux], KmQqMi] = arguments;
  const value2 = kxCpux
    .map(
      KmQqMi.zTtZSG(function (...args) {
        var options2 = {};
        return KmQqMi.q4jNmSt(args, options2);
      }),
    )
    .join(" ");
  if (
    cCJbmHh === "error" ||
    cCJbmHh === "warn" ||
    value2.includes(KmQqMi.HDgMEG.BRAND_NAME) ||
    value2.includes("nexus")
  ) {
    KmQqMi.WFShM6.logs.unshift({
      type: cCJbmHh,
      message: value2.substring(0, 500),
      timestamp: new Date(),
    });
    if (KmQqMi.WFShM6.logs.length > KmQqMi.WFShM6.maxLogs) {
      KmQqMi.WFShM6.logs = KmQqMi.WFShM6.logs.slice(0, KmQqMi.WFShM6.maxLogs);
    }
    KmQqMi.WFShM6.updateConsoleOutput();
  }
}
function helper034() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  if (typeof cCJbmHh === "object") {
    try {
      return JSON.stringify(cCJbmHh);
    } catch {
      return String(cCJbmHh);
    }
  }
  return String(cCJbmHh);
}
async function helper035() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  const value2 = await kxCpux.k0eEg1(cCJbmHh.responseText, kxCpux.Y6cfgAw);
  value2.error
    ? ((kxCpux.Xttm9Og.removeButton.disabled = false),
      kxCpux.TQF0vY("An error occurred.", value2.message))
    : window.location.reload();
}
async function helper036() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  cCJbmHh.preventDefault();
  await kxCpux.O66ZjC.removeServiceKey();
}
function helper037() {
  "use strict";

  var [[cCJbmHh, kxCpux, KmQqMi, K7fTKVu], arHRLK] = arguments;
  if (!K7fTKVu) {
    return;
  }
  const element2 = arHRLK.JvCBaP.tabs.querySelector('[data-tab="' + KmQqMi + '"]');
  if (element2) {
    element2.click();
  }
}
function helper038() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  cCJbmHh.style.display = "none";
}
function helper039() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  cCJbmHh.classList.remove("active");
}
function helper040() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  cCJbmHh.addEventListener("click", function (...event) {
    var options2 = {
      get VhVn8zG() {
        return cCJbmHh;
      },
      get jHglSt() {
        return kxCpux.rBlYJVE;
      },
    };
    return kxCpux.mdY5eA7(event, options2);
  });
}
function helper041() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  const attribute = cCJbmHh.VhVn8zG.getAttribute("data-tab");
  if (!attribute) {
    return;
  }
  cCJbmHh.jHglSt.activateTab(cCJbmHh.VhVn8zG, attribute);
  cCJbmHh.jHglSt.ctx.GM_setValue("menuTab", attribute);
}
function helper042() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  const element2 = document.querySelector('[data-tab="' + cCJbmHh + '"]');
  element2?.click();
}
function helper043() {
  "use strict";

  var [[cCJbmHh, kxCpux], KmQqMi] = arguments;
  if (!KmQqMi.RCYJRCM(kxCpux)) {
    cCJbmHh[kxCpux] = KmQqMi.WWz1Y8.GM_getValue(kxCpux);
  }
  return cCJbmHh;
}
async function helper044() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  try {
    let parsed = await JSON.parse(cCJbmHh.target?.result),
      options2 = {};
    Object.entries(parsed).forEach(
      kxCpux.DBHgJo(function (...args) {
        var options4 = {
          get tYT6BA() {
            return options2;
          },
          set tYT6BA(arg1) {
            options2 = arg1;
          },
          laMlnnW(...args2) {
            return kxCpux.NY6kf7(...args2);
          },
        };
        return kxCpux.MO3tvR(args, options4);
      }),
    );
    const value2 = kxCpux.PgfBaZt.name.replace(".json", "").replace(new RegExp("-", "g"), " "),
      options3 = {
        id: kxCpux.HUkEABi.generateConfigId(),
        name: value2.charAt(0).toUpperCase() + value2.slice(1),
        data: options2,
        createdAt: Date.now(),
      };
    kxCpux.HUkEABi.configs.unshift(options3);
    kxCpux.HUkEABi.saveSavedConfigs();
    kxCpux.HUkEABi.renderConfigList();
    Object.entries(options2).forEach(
      kxCpux.DBHgJo(function (...args) {
        var options4 = {
          get YlcQad() {
            return kxCpux.wxzn8MU;
          },
          get FNJwlm() {
            return kxCpux.HUkEABi;
          },
          slO3d0g(...args2) {
            return kxCpux.NY6kf7(...args2);
          },
        };
        return kxCpux.xwsFq0(args, options4);
      }),
    );
    kxCpux.iOfA36S('\u2705 Imported "' + options3.name + '"', 5000);
  } catch (error) {
    console.error("" + kxCpux.SrhgaWj.BRAND_NAME + ": Error loading config:", error);
    kxCpux.iOfA36S("\u274C Error loading config. It may be corrupted.", 5000);
  }
}
function helper045() {
  "use strict";

  var [[[cCJbmHh, kxCpux]], KmQqMi] = arguments;
  if (KmQqMi.slO3d0g(cCJbmHh)) {
    return;
  }
  KmQqMi.YlcQad.GM_setValue(cCJbmHh, kxCpux);
  KmQqMi.FNJwlm.applyConfigValue(cCJbmHh, kxCpux);
}
function helper046() {
  "use strict";

  var [[[cCJbmHh, kxCpux]], KmQqMi] = arguments;
  if (!KmQqMi.laMlnnW(cCJbmHh)) {
    KmQqMi.tYT6BA[cCJbmHh] = kxCpux;
  }
}
function helper047() {
  "use strict";

  var [[cCJbmHh, kxCpux, KmQqMi], K7fTKVu] = arguments;
  const blob = new Blob([cCJbmHh], {
    type: KmQqMi,
  });
  if (window.navigator.msSaveOrOpenBlob) {
    window.navigator.msSaveOrOpenBlob(blob, kxCpux);
  } else {
    const aElement = document.createElement("a"),
      value2 = URL.createObjectURL(blob);
    aElement.href = value2;
    aElement.download = kxCpux;
    document.body.appendChild(aElement);
    aElement.click();
    setTimeout(function (...args) {
      var options2 = {
        get USJ8LxY() {
          return aElement;
        },
        get FBPdZlu() {
          return value2;
        },
      };
      return K7fTKVu.mhr8_o(args, options2);
    }, 0);
  }
}
function helper048() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  document.body.removeChild(cCJbmHh.USJ8LxY);
  URL.revokeObjectURL(cCJbmHh.FBPdZlu);
}
function helper049() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  const date = new Date(cCJbmHh);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}
function helper050() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  const divElement = document.createElement("div");
  divElement.textContent = cCJbmHh;
  return divElement.innerHTML;
}
function helper051() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  if (cCJbmHh.key === "Enter") {
    cCJbmHh.preventDefault();
    kxCpux.iVDhT7r();
  } else {
    if (cCJbmHh.key === "Escape") {
      kxCpux.NYGeB5.renderConfigList();
    }
  }
}
function helper052() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  const value2 = cCJbmHh.YU7ny6.value.trim() || cCJbmHh.HuERdQ.name;
  cCJbmHh.jNj7opm.renameConfig(cCJbmHh.wnHmoD, value2);
}
function helper053() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  return cCJbmHh.id === kxCpux.M50sP_;
}
function helper054() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  cCJbmHh.addEventListener(
    "click",
    kxCpux.x3O6OWg(function (...args) {
      var options2 = {
        get JCxnJ0() {
          return cCJbmHh;
        },
        get vOL4h4() {
          return kxCpux.OYwZV7t;
        },
        IQWfHtK(...args2) {
          return kxCpux.x3O6OWg(...args2);
        },
        rwlg19x(...args2) {
          return kxCpux.MY57zyq(...args2);
        },
      };
      return kxCpux.Nh1fNjG(args, options2);
    }),
  );
}
function helper055() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  if (cCJbmHh.target.closest(".config-item-btn, .config-rename-input")) {
    return;
  }
  const value2 = kxCpux.JCxnJ0.dataset.id,
    value3 = kxCpux.vOL4h4.configs.find(
      kxCpux.IQWfHtK(function (...args) {
        var options2 = {
          get WZ3eR6() {
            return value2;
          },
        };
        return kxCpux.rwlg19x(args, options2);
      }),
    );
  if (value3) {
    kxCpux.vOL4h4.applyConfig(value3);
  }
}
function helper056() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  return cCJbmHh.id === kxCpux.WZ3eR6;
}
function helper057() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  cCJbmHh.addEventListener(
    "click",
    kxCpux.nQubB7(function (...args) {
      var options2 = {
        get YxYXkO() {
          return cCJbmHh;
        },
        get kaJY2D() {
          return kxCpux.py0SAge;
        },
        B5kBx7(...args2) {
          return kxCpux.nQubB7(...args2);
        },
        QJqamX(...args2) {
          return kxCpux.nzCRur(...args2);
        },
      };
      return kxCpux.F6XHUoB(args, options2);
    }),
  );
}
function helper058() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  cCJbmHh.stopPropagation();
  const value2 = kxCpux.YxYXkO.dataset.action,
    value3 = kxCpux.YxYXkO.dataset.id;
  if (!value3) {
    return;
  }
  const value4 = kxCpux.kaJY2D.configs.find(
    kxCpux.B5kBx7(function (...args) {
      var options2 = {
        get zimJ_5() {
          return value3;
        },
      };
      return kxCpux.QJqamX(args, options2);
    }),
  );
  if (!value4) {
    return;
  }
  switch (value2) {
    case "apply":
      kxCpux.kaJY2D.applyConfig(value4);
      break;
    case "rename":
      kxCpux.kaJY2D.startRename(value3);
      break;
    case "update":
      kxCpux.kaJY2D.updateConfig(value3);
      break;
    case "export":
      kxCpux.kaJY2D.exportConfig(value4);
      break;
    case "delete":
      kxCpux.kaJY2D.deleteConfig(value3);
      break;
  }
}
function helper059() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  return cCJbmHh.id === kxCpux.zimJ_5;
}
function helper060() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  return (
    '\n      <div class="config-item ' +
    (cCJbmHh.id === kxCpux.yg2gTD ? "active" : "") +
    '" data-id="' +
    cCJbmHh.id +
    `">
        <div class="config-item-main">
          <div class="config-item-info">
            <span class="config-item-name" data-id="` +
    cCJbmHh.id +
    '">' +
    kxCpux.uftJgMq.escapeHtml(cCJbmHh.name) +
    '</span>\n            <span class="config-item-date">' +
    kxCpux.uftJgMq.formatDate(cCJbmHh.createdAt) +
    `</span>
          </div>
          <div class="config-item-actions">
            <button class="config-item-btn" data-action="rename" data-id="` +
    cCJbmHh.id +
    `" title="Rename config">
              <i class="fas fa-pen"></i>
            </button>
            <button class="config-item-btn" data-action="apply" data-id="` +
    cCJbmHh.id +
    `" title="Apply this config">
              <i class="fas fa-check"></i>
            </button>
            <button class="config-item-btn" data-action="update" data-id="` +
    cCJbmHh.id +
    `" title="Update with current settings">
              <i class="fas fa-sync"></i>
            </button>
            <button class="config-item-btn" data-action="export" data-id="` +
    cCJbmHh.id +
    `" title="Export config">
              <i class="fas fa-download"></i>
            </button>
            <button class="config-item-btn config-item-btn-danger" data-action="delete" data-id="` +
    cCJbmHh.id +
    `" title="Delete config">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    `
  );
}
function helper061() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  return cCJbmHh.id === kxCpux.XAtGPC;
}
function helper062() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  return cCJbmHh.id !== kxCpux._Eecfk;
}
function helper063() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  return cCJbmHh.id === kxCpux.lr5Pc2;
}
function helper064() {
  "use strict";

  var [[[cCJbmHh, kxCpux]], KmQqMi] = arguments;
  if (KmQqMi.RYvzVuj(cCJbmHh)) {
    return;
  }
  KmQqMi.bBewNzJ.GM_setValue(cCJbmHh, kxCpux);
  KmQqMi.sDiAvY.applyConfigValue(cCJbmHh, kxCpux);
}
function helper065() {
  "use strict";

  var [[cCJbmHh, kxCpux], KmQqMi] = arguments;
  if (!KmQqMi._YBVi9(kxCpux)) {
    cCJbmHh[kxCpux] = KmQqMi.c9e1WWu.GM_getValue(kxCpux);
  }
  return cCJbmHh;
}
function helper066() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  return "config_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9);
}
function helper067() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  cCJbmHh.addEventListener(
    "click",
    kxCpux.IOJp0Px(function (...args) {
      var options2 = {
        get eCSnyXY() {
          return kxCpux.yqJHxr;
        },
      };
      return kxCpux.HNJecDY(args, options2);
    }),
  );
}
function helper068() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  const value2 = cCJbmHh.currentTarget.dataset.preset;
  if (value2) {
    kxCpux.eCSnyXY.applyPreset(value2);
  }
}
function helper069() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  cCJbmHh.aBg7NZW.createNewConfig();
}
function helper070() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  cCJbmHh.YHPADOw.exportCurrentConfig();
}
function helper071() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  kxCpux.z0bmvn.loadConfig(cCJbmHh);
}
function helper072() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  cCJbmHh.SGPjJ1.fileInput.click();
}
function helper073() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  const items = [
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
  document.body.classList.remove(...items);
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
    lowercase = String(cCJbmHh || "").toLowerCase(),
    value2 = options2[lowercase];
  if (value2 && value2 !== "blue-theme") {
    document.body.classList.add(value2);
  }
}
function helper074() {
  "use strict";

  var [[cCJbmHh, kxCpux, KmQqMi, K7fTKVu], arHRLK] = arguments;
  if (!K7fTKVu) {
    return;
  }
  arHRLK.HqJnOV.themeSelect.value = KmQqMi;
  arHRLK.kHHAxt7.applyTheme(KmQqMi);
}
function helper075() {
  "use strict";

  var [[cCJbmHh, kxCpux, KmQqMi, K7fTKVu], arHRLK] = arguments;
  if (!K7fTKVu) {
    return;
  }
  const value2 = typeof KmQqMi === "boolean" ? KmQqMi : KmQqMi === "true";
  arHRLK.WgkmHbd.setDarkMode(value2);
}
function helper076() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  const value2 = cCJbmHh.target.value;
  kxCpux.lOWHPLb.applyTheme(value2);
  kxCpux._HUyMpa.ctx.GM_setValue("selectedTheme", value2);
}
function helper077() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  const value2 = cCJbmHh.MBuCDl3.ctx.GM_getValue("darkModeEnabled", false),
    value3 = !value2;
  cCJbmHh.MBuCDl3.ctx.GM_setValue("darkModeEnabled", value3);
  cCJbmHh.MBuCDl3.setDarkMode(value3);
}
function helper078() {
  "use strict";

  var [[cCJbmHh, kxCpux], KmQqMi] = arguments;
  const element2 = document.getElementById(cCJbmHh);
  if (!element2) {
    return;
  }
  element2.classList.add("disabled");
  element2.dataset.disabledReason = kxCpux;
  const featureContentElement = element2.querySelector(".feature-content");
  if (!featureContentElement) {
    return;
  }
  if (!element2.querySelector(".disabled-message")) {
    const divElement = document.createElement("div");
    divElement.className = "disabled-message";
    divElement.innerHTML = '<i class="fas fa-lock"></i> ';
    const spanElement = document.createElement("span");
    spanElement.textContent = kxCpux;
    divElement.appendChild(spanElement);
    element2.appendChild(divElement);
  }
  element2.onclick = KmQqMi.lDtzYB(function (...args) {
    var options2 = {
      get IYsl0P3() {
        return element2;
      },
      pXgW4P(...args2) {
        return KmQqMi.DZG5eU7(...args2);
      },
    };
    return KmQqMi.UxI4ck(args, options2);
  });
}
function helper079() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  cCJbmHh.preventDefault();
  cCJbmHh.stopPropagation();
  kxCpux.IYsl0P3.classList.add("shake");
  setTimeout(function (...args) {
    var options2 = {
      get qU0mZt4() {
        return kxCpux.IYsl0P3;
      },
    };
    return kxCpux.pXgW4P(args, options2);
  }, 400);
}
function helper080() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  cCJbmHh.qU0mZt4.classList.remove("shake");
}
function helper081() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  const items = [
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
  items.forEach(
    cCJbmHh.BDdNnZ(function (...args) {
      var options2 = {
        cOLHZm5(...args2) {
          return cCJbmHh.BDdNnZ(...args2);
        },
        kCgXzw(...args2) {
          return cCJbmHh.JagT8aC(...args2);
        },
      };
      return cCJbmHh.geJTPBQ(args, options2);
    }),
  );
  const courseTitleElement = document.getElementById("course-title");
  if (courseTitleElement) {
    courseTitleElement.style.filter = "";
  }
}
function helper082() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  document.querySelectorAll(cCJbmHh).forEach(
    kxCpux.cOLHZm5(function (...args) {
      var options2 = {};
      return kxCpux.kCgXzw(args, options2);
    }),
  );
}
function helper083() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  cCJbmHh.style.filter = "";
}
function helper084() {
  "use strict";

  var [[cCJbmHh, kxCpux, KmQqMi, K7fTKVu], arHRLK] = arguments;
  if (!K7fTKVu) {
    return;
  }
  arHRLK.IrmNwJ.value = String(KmQqMi);
  const value2 = parseInt(arHRLK.uYWXYF.value),
    value3 = parseInt(arHRLK.IrmNwJ.value);
  if (!isNaN(value2) && !isNaN(value3) && value2 > value3) {
    arHRLK.IrmNwJ.value = value2.toString();
  }
}
function helper085() {
  "use strict";

  var [[cCJbmHh, kxCpux, KmQqMi, K7fTKVu], arHRLK] = arguments;
  if (!K7fTKVu) {
    return;
  }
  arHRLK.qVyoZ4b.value = String(KmQqMi);
  const value2 = parseInt(arHRLK.qVyoZ4b.value),
    value3 = parseInt(arHRLK.plzZ_Je.value);
  if (!isNaN(value2) && !isNaN(value3) && value2 > value3) {
    arHRLK.qVyoZ4b.value = value3.toString();
  }
}
function helper086() {
  "use strict";

  var [[cCJbmHh, kxCpux, KmQqMi, K7fTKVu], arHRLK] = arguments;
  if (kxCpux && !KmQqMi) {
    arHRLK.h9wCXzk.getInstance().set("isAutoWriting", false);
  }
}
function helper087() {
  "use strict";

  var [[cCJbmHh, kxCpux, KmQqMi, K7fTKVu], arHRLK] = arguments;
  if (KmQqMi) {
    if (typeof window.censorPrivateInfoLoop === "function") {
      window.censorPrivateInfoLoop();
    }
  } else {
    arHRLK.fSLmA5.removeCensoring();
  }
}
function helper088() {
  "use strict";

  var [[cCJbmHh, kxCpux, KmQqMi, K7fTKVu], arHRLK] = arguments;
  if (!K7fTKVu) {
    return;
  }
  arHRLK.GgtMGY.value = String(KmQqMi);
}
function helper089() {
  "use strict";

  var [[cCJbmHh, kxCpux, KmQqMi, K7fTKVu], arHRLK] = arguments;
  if (!K7fTKVu) {
    return;
  }
  arHRLK.BJfYQC.value = String(KmQqMi);
}
function helper090() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  kxCpux.J07Zh_w.ctx.GM_addValueChangeListener(
    cCJbmHh.id,
    kxCpux.JijmC1f(function (...args) {
      var options2 = {
        get fb2I9k8() {
          return cCJbmHh;
        },
        set fb2I9k8(arg1) {
          cCJbmHh = arg1;
        },
      };
      return kxCpux.r8a6FAj(args, options2);
    }, 4),
  );
}
function helper091() {
  "use strict";

  var [[cCJbmHh, kxCpux, KmQqMi, K7fTKVu], arHRLK] = arguments;
  if (!K7fTKVu) {
    return;
  }
  arHRLK.fb2I9k8.value = String(KmQqMi);
}
function helper092() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  kxCpux.ZAw6T5.ctx.GM_addValueChangeListener(
    cCJbmHh.id,
    kxCpux.lXvoeKn(function (...args) {
      var options2 = {
        get pXT7ehI() {
          return cCJbmHh;
        },
      };
      return kxCpux.IoslT1e(args, options2);
    }, 4),
  );
}
function helper093() {
  "use strict";

  var [[cCJbmHh, kxCpux, KmQqMi, K7fTKVu], arHRLK] = arguments;
  if (!K7fTKVu) {
    return;
  }
  arHRLK.pXT7ehI.classList.toggle("on", typeof KmQqMi === "boolean" ? KmQqMi : KmQqMi === "true");
}
function helper094() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  if (
    cCJbmHh.id === "autoAssessmentMinGradeRange" ||
    cCJbmHh.id === "autoAssessmentMaxGradeRange" ||
    cCJbmHh.id === "videoControlsSkipper" ||
    cCJbmHh.id === "videoControlsSpeed"
  ) {
    return;
  }
  let value2 = cCJbmHh.id;
  const value3 = [
      "autoAdvanceMinDelay",
      "autoAdvanceMinDelayTime",
      "autoAdvanceMaxDelay",
      "autoAdvanceMaxDelayTime",
    ].includes(cCJbmHh.id),
    value4 = [
      "autoSubmitMinDelay",
      "autoSubmitMinDelayTime",
      "autoSubmitMaxDelay",
      "autoSubmitMaxDelayTime",
    ].includes(cCJbmHh.id);
  if (value3 && kxCpux.Cf7C2qG) {
    value2 = "" + cCJbmHh.id + "-" + kxCpux.Cf7C2qG.value;
  } else {
    if (value4 && kxCpux.TCJvkya) {
      value2 = "" + cCJbmHh.id + "-" + kxCpux.TCJvkya.value;
    }
  }
  const value5 = value3 || value4,
    value6 =
      cCJbmHh.tagName === "INPUT" && value5 ? "0" : cCJbmHh.tagName === "SELECT" && value5 ? "sec" : "",
    value7 = kxCpux.rbECgvJ.ctx.GM_getValue(value2, value6);
  if (cCJbmHh.tagName === "INPUT") {
    const value9 = cCJbmHh;
    value9.type === "checkbox" || value9.type === "radio"
      ? (value9.checked = String(value7) === "true")
      : (value9.value = String(value7));
  } else {
    if (cCJbmHh.tagName === "SELECT") {
      cCJbmHh.value = String(value7);
    }
  }
  const value8 = cCJbmHh.tagName === "INPUT" ? "input" : "change";
  cCJbmHh.addEventListener(
    value8,
    kxCpux.Wpx_7T(function (...args) {
      var options2 = {
        get xEXpG7() {
          return cCJbmHh;
        },
        get SOUGv2_() {
          return value3;
        },
        get MVMZalC() {
          return kxCpux.Cf7C2qG;
        },
        get KG1OAo() {
          return value4;
        },
        get vVwlhc() {
          return kxCpux.TCJvkya;
        },
        get R4oFvY2() {
          return kxCpux.rbECgvJ;
        },
      };
      return kxCpux.Vu9n4mA(args, options2);
    }),
  );
}
function helper095() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  const target2 = cCJbmHh.target;
  let value2 = kxCpux.xEXpG7.id;
  if (kxCpux.SOUGv2_ && kxCpux.MVMZalC) {
    value2 = "" + kxCpux.xEXpG7.id + "-" + kxCpux.MVMZalC.value;
  } else {
    if (kxCpux.KG1OAo && kxCpux.vVwlhc) {
      value2 = "" + kxCpux.xEXpG7.id + "-" + kxCpux.vVwlhc.value;
    }
  }
  const value3 =
    target2 instanceof HTMLInputElement && (target2.type === "checkbox" || target2.type === "radio")
      ? target2.checked.toString()
      : target2.value;
  kxCpux.R4oFvY2.ctx.GM_setValue(value2, value3);
  if (kxCpux.SOUGv2_ && kxCpux.MVMZalC?.value === "default") {
    kxCpux.R4oFvY2.ctx.GM_setValue(kxCpux.xEXpG7.id, value3);
  }
}
function helper096() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  return ["INPUT", "SELECT"].includes(cCJbmHh.tagName);
}
function helper097() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  cCJbmHh.addEventListener(
    "input",
    kxCpux.pFod8Z(function (...args) {
      var options2 = {};
      return kxCpux.nImLFg(args, options2);
    }),
  );
}
function helper098() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  const target2 = cCJbmHh.target;
  let value2 = target2.value.replace(new RegExp("\\D", "g"), "");
  if (Number(value2) > 600) {
    value2 = "600";
  }
  target2.value = value2;
}
function helper099() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  return cCJbmHh.tagName === "INPUT";
}
function helper100() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  const target2 = cCJbmHh.target;
  kxCpux._zii6c.ctx.GM_setValue("autoSubmitDelayActivityType", target2.value);
  if (kxCpux.AGASQE) {
    kxCpux.AGASQE.value = kxCpux._zii6c.ctx.GM_getValue("autoSubmitMinDelay-" + target2.value, "0");
  }
  if (kxCpux.fxIa2DL) {
    kxCpux.fxIa2DL.value = kxCpux._zii6c.ctx.GM_getValue("autoSubmitMaxDelay-" + target2.value, "0");
  }
  if (kxCpux.dc6qlL) {
    kxCpux.dc6qlL.value = kxCpux._zii6c.ctx.GM_getValue(
      "autoSubmitMinDelayTime-" + target2.value,
      "sec",
    );
  }
  if (kxCpux.rwHyTQo) {
    kxCpux.rwHyTQo.value = kxCpux._zii6c.ctx.GM_getValue(
      "autoSubmitMaxDelayTime-" + target2.value,
      "sec",
    );
  }
}
function helper101() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  const target2 = cCJbmHh.target;
  kxCpux.O7BANj.ctx.GM_setValue("autoAdvanceDelayActivityType", target2.value);
  if (kxCpux.aRnc1IL) {
    kxCpux.aRnc1IL.value = kxCpux.O7BANj.ctx.GM_getValue("autoAdvanceMinDelay-" + target2.value, "0");
  }
  if (kxCpux.WjJfh2u) {
    kxCpux.WjJfh2u.value = kxCpux.O7BANj.ctx.GM_getValue("autoAdvanceMaxDelay-" + target2.value, "0");
  }
  if (kxCpux.O9WoXj) {
    kxCpux.O9WoXj.value = kxCpux.O7BANj.ctx.GM_getValue(
      "autoAdvanceMinDelayTime-" + target2.value,
      "sec",
    );
  }
  if (kxCpux.TpkBep) {
    kxCpux.TpkBep.value = kxCpux.O7BANj.ctx.GM_getValue(
      "autoAdvanceMaxDelayTime-" + target2.value,
      "sec",
    );
  }
}
function helper102() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  const value2 = cCJbmHh.vAaqIP.value.replace(new RegExp("\\D", "g"), ""),
    value3 = Math.max(50, Math.min(1000, parseInt(value2) || 100));
  cCJbmHh.vAaqIP.value = "" + value3 + "%";
  cCJbmHh.zIZqaCX.ctx.GM_setValue("videoControlsSpeed", "" + value3 + "%");
}
function helper103() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  cCJbmHh.Zguz8Bd.value = cCJbmHh.Zguz8Bd.value.replace("%", "");
}
function helper104() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  cCJbmHh.dZb5My.ctx.GM_setValue("videoControlsSkipper", cCJbmHh.vslJuVw.value);
  cCJbmHh.Al_VIW();
}
function helper105() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  const value2 = cCJbmHh.EerrE5d.value === "enabled";
  cCJbmHh.QmKTc8Y.disabled = value2;
  if (cCJbmHh.tRNRfT6) {
    cCJbmHh.tRNRfT6.style.opacity = value2 ? "0.5" : "1";
  }
}
function helper106() {
  "use strict";

  var [[cCJbmHh, kxCpux], KmQqMi] = arguments;
  cCJbmHh.addEventListener("focus", function (...event) {
    var options2 = {
      get QgPXYir() {
        return cCJbmHh;
      },
      set QgPXYir(arg1) {
        cCJbmHh = arg1;
      },
    };
    return KmQqMi.DRQXYe(event, options2);
  });
  cCJbmHh.addEventListener("blur", function (...event) {
    var options2 = {
      get veUb4S() {
        return cCJbmHh;
      },
      set veUb4S(arg1) {
        cCJbmHh = arg1;
      },
      get fN06Kh() {
        return KmQqMi.mXad8n;
      },
      get R3yfwvp() {
        return kxCpux;
      },
      get hCYFQW() {
        return KmQqMi.qxOWGgn;
      },
      set hCYFQW(arg1) {
        KmQqMi.qxOWGgn = arg1;
      },
      get wExWHK() {
        return KmQqMi.bPLUAy;
      },
    };
    return KmQqMi.DLvjAsb(event, options2);
  });
  cCJbmHh.addEventListener("input", function (...event) {
    var options2 = {
      get UP1objL() {
        return KmQqMi.qxOWGgn;
      },
      set UP1objL(arg1) {
        KmQqMi.qxOWGgn = arg1;
      },
      get lQjxsY() {
        return KmQqMi.bPLUAy;
      },
    };
    return KmQqMi.kRz8x3O(event, options2);
  });
}
function helper107() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  const value2 = parseInt(cCJbmHh.UP1objL.value),
    value3 = parseInt(cCJbmHh.lQjxsY.value);
  if (!isNaN(value2) && !isNaN(value3) && value2 > value3) {
    cCJbmHh.UP1objL.value = "" + value3 + "%";
  }
}
function helper108() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  const value2 = cCJbmHh.veUb4S.value.replace(new RegExp("\\D", "g"), ""),
    value3 = Math.max(0, Math.min(100, parseInt(value2) || 0));
  cCJbmHh.veUb4S.value = "" + value3 + "%";
  cCJbmHh.fN06Kh.ctx.GM_setValue(cCJbmHh.R3yfwvp, "" + value3 + "%");
  const value4 = parseInt(cCJbmHh.hCYFQW.value),
    value5 = parseInt(cCJbmHh.wExWHK.value);
  if (value4 > value5) {
    cCJbmHh.hCYFQW.value = "" + value5 + "%";
    cCJbmHh.fN06Kh.ctx.GM_setValue("autoAssessmentMinGradeRange", "" + value5 + "%");
  }
}
function helper109() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  cCJbmHh.QgPXYir.value = cCJbmHh.QgPXYir.value.replace("%", "");
}
function helper110() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  const value2 = cCJbmHh.id,
    value3 = kxCpux.u6L14b.ctx.GM_getValue(value2, false);
  cCJbmHh.classList.toggle("on", value3);
  cCJbmHh.addEventListener("click", function (...event) {
    var options2 = {
      get H_Sbpff() {
        return cCJbmHh;
      },
      get Pr3RDGl() {
        return kxCpux.u6L14b;
      },
      get Y_2AyN() {
        return value2;
      },
    };
    return kxCpux.lrOOcil(event, options2);
  });
}
function helper111() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  const value2 = cCJbmHh.H_Sbpff.classList.toggle("on");
  cCJbmHh.Pr3RDGl.ctx.GM_setValue(cCJbmHh.Y_2AyN, value2);
}
function helper112() {
  "use strict";

  var [[cCJbmHh, kxCpux, KmQqMi], K7fTKVu] = arguments;
  const bounds = cCJbmHh.getBoundingClientRect(),
    value2 = Math.max(bounds.width, bounds.height),
    spanElement = document.createElement("span");
  spanElement.className = "ripple";
  spanElement.style.width = spanElement.style.height = "" + value2 + "px";
  spanElement.style.left = "" + (kxCpux - bounds.left - value2 / 2) + "px";
  spanElement.style.top = "" + (KmQqMi - bounds.top - value2 / 2) + "px";
  cCJbmHh.appendChild(spanElement);
  setTimeout(function (...args) {
    var options2 = {
      get dXT1bp0() {
        return spanElement;
      },
    };
    return K7fTKVu.hh7K5M(args, options2);
  }, 500);
}
function helper113() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  cCJbmHh.dXT1bp0.remove();
}
function helper114() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  cCJbmHh.mC1OIx.enforceVisibility();
}
function helper115() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  const container = cCJbmHh.target.closest("button, .tab-button");
  if (!container || !kxCpux.ktnLKuC.menu.contains(container)) {
    return;
  }
  kxCpux.ktnLKuC.addRipple(container, cCJbmHh.clientX, cCJbmHh.clientY);
}
function helper116() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  const value2 = cCJbmHh.OfeSj1j.menu.classList.toggle("collapsed");
  cCJbmHh.OfeSj1j.ctx.GM_setValue("menuCollapsed", value2);
  cCJbmHh.OfeSj1j.collapseButton.innerHTML =
    '<i class="fas fa-chevron-' + (value2 ? "right" : "left") + '"></i>';
}
function helper117() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  cCJbmHh.Bdps0z.endDrag();
}
function helper118() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  kxCpux.SaHIDJ.handleTouchMove(cCJbmHh);
}
function helper119() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  kxCpux.NZYiro.handleTouchStart(cCJbmHh);
}
function helper120() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  cCJbmHh.e0JkJ2D.endDrag();
}
function helper121() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  kxCpux.hXlmNk.handleMouseMove(cCJbmHh);
}
function helper122() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  kxCpux.skzLJu.handleMouseDown(cCJbmHh);
}
function helper123() {
  "use strict";

  var [[cCJbmHh, kxCpux, KmQqMi, K7fTKVu], arHRLK] = arguments;
  arHRLK.uDv5CC2.menu.style.display = KmQqMi ? "none" : "";
}
function helper124() {
  "use strict";

  var [[cCJbmHh, kxCpux, KmQqMi, K7fTKVu], arHRLK] = arguments;
  if (!K7fTKVu) {
    return;
  }
  arHRLK.zqYM4P.menu.classList.toggle(
    "collapsed",
    typeof KmQqMi === "boolean" ? KmQqMi : KmQqMi === "true",
  );
  arHRLK.zqYM4P.collapseButton.innerHTML =
    '<i class="fas fa-chevron-' + (KmQqMi ? "right" : "left") + '"></i>';
}
function helper125() {
  "use strict";

  var [[cCJbmHh, kxCpux, KmQqMi, K7fTKVu], arHRLK] = arguments;
  if (K7fTKVu) {
    const value2 = arHRLK.OhBTP9.clampPosition(
      parseInt(arHRLK.OhBTP9.menu.style.left, 10) || 0,
      Number(KmQqMi),
    );
    arHRLK.OhBTP9.menu.style.transition = "top 0.3s ease";
    arHRLK.OhBTP9.menu.style.top = "" + value2.top + "px";
  }
}
function helper126() {
  "use strict";

  var [[cCJbmHh, kxCpux, KmQqMi, K7fTKVu], arHRLK] = arguments;
  if (K7fTKVu) {
    const value2 = arHRLK.Vr0Arw.clampPosition(
      Number(KmQqMi),
      parseInt(arHRLK.Vr0Arw.menu.style.top, 10) || 0,
    );
    arHRLK.Vr0Arw.menu.style.transition = "left 0.3s ease";
    arHRLK.Vr0Arw.menu.style.left = "" + value2.left + "px";
  }
}
function helper127() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  cCJbmHh.umJDx9b.enforceVisibility();
}
function helper128() {
  "use strict";

  var [[cCJbmHh], kxCpux] = arguments;
  Object.entries(cCJbmHh).forEach(([arg1, arg2]) => {
    this.set(arg1, arg2);
  });
}
function helper129() {
  "use strict";

  var [[], cCJbmHh] = arguments;
  if (!cCJbmHh.xlDzyVE.instance) {
    cCJbmHh.xlDzyVE.instance = new cCJbmHh.xlDzyVE();
  }
  return cCJbmHh.xlDzyVE.instance;
}
function helper130(arg1, arg2 = 1) {
  Object.defineProperty(arg1, "length", {
    value: arg2,
    configurable: false,
  });
  return arg1;
}
let state131 = null;
/* NNeReH */
function setApiBase(baseUrl) {
  try {
    const url = new URL(baseUrl);
    if (url.protocol === "https:" || (url.protocol === "http:" && ["127.0.0.1", "localhost"].includes(url.hostname))) state131 = url.origin;
  } catch {}
}

/* CsFpSD */
function apiBase() {
  return state131 || config._bakedBaseUrl;
}
const config = {
    BRAND_NAME: "Nexus",
    _bakedBaseUrl: "http://127.0.0.1:4181",
    get BASE_URL() {
      return apiBase();
    },
    PURCHASE_KEY_URL: "http://127.0.0.1:4181/admin",
    SUPPORT_URL: "http://127.0.0.1:4181",
    SECRET_KEY_BASE64: "NkZCcW5HMHoyOWNVcDE0S2xzZWt0U3drcWg0OG9xYUQ=",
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
  };
class SharedState {
  constructor() {
    this.state = {
      questionComponentsEx: [],
    };
    this.listeners = new Map();
  }
  static getInstance(...args) {
    var options2 = {
      get xlDzyVE() {
        return SharedState;
      },
      set xlDzyVE(arg1) {
        SharedState = arg1;
      },
    };
    return helper129(args, options2);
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
    return helper128(args, options2);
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
    const items = ["scriptVersion"];
    Object.keys(this.state).forEach((item) => {
      if (!items.includes(item)) {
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
SharedState.getInstance();
/* hxaICG */
function decodeTokenPart(arg1) {
  arg1 = arg1.replace(new RegExp("-", "g"), "+").replace(new RegExp("_", "g"), "/");
  const value2 = "=".repeat((4 - (arg1.length % 4)) % 4);
  return atob(arg1 + value2);
}
/* lCPX9U */
function helper133(arg1) {
  const value2 = atob(arg1),
    length2 = value2.length,
    bytes = new Uint8Array(length2);
  for (let index = 0; index < length2; index++) bytes[index] = value2.charCodeAt(index);
  return bytes;
}
/* GrrzmW1 */
function helper134(arg1) {
  let value2 = "";
  for (let index = 0; index < arg1.length; index++) value2 += String.fromCharCode(arg1[index]);
  return btoa(value2);
}
/* dCZgYaV → w5spr1t */
async function importKey() {
  const keyBytes = helper133(config.SECRET_KEY_BASE64);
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
/* xrns5j → g_lfye9 */
async function encryptMessage(payload, key2) {
  const iv2 = crypto.getRandomValues(new Uint8Array(12)),
    plaintext = new TextEncoder().encode(JSON.stringify(payload)),
    ciphertext = await crypto.subtle.encrypt(
      {
        name: "AES-GCM",
        iv: iv2,
      },
      key2,
      plaintext,
    ),
    envelope = new Uint8Array(iv2.length + ciphertext.byteLength);
  envelope.set(iv2, 0);
  envelope.set(new Uint8Array(ciphertext), iv2.length);
  return helper134(envelope);
}
/* Z913pE → epqp7VY */
async function decryptMessage(encoded, key2) {
  const bytes = helper133(encoded),
    iv2 = bytes.slice(0, 12),
    ciphertext = bytes.slice(12),
    plaintext = await crypto.subtle.decrypt(
      {
        name: "AES-GCM",
        iv: iv2,
      },
      key2,
      ciphertext,
    );
  return await JSON.parse(new TextDecoder().decode(plaintext));
}
/* Umygqe → PoWctl */
async function login(
  options2,
  request = globalThis.GM_xmlhttpRequest,
  registerMenu = globalThis.GM_registerMenuCommand,
) {
  if (request.customBackend) return request.customBackend.login();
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
  const fields = {
      userId: String(userId2 || "unknown"),
      isNova: false,
      isSlide: false,
      platform: options2.platform,
      noModule: options2.noModule || false,
      beta: beta2,
    },
    encrypted = await encryptMessage(fields, key2);
  if (fields.userId) {
    registerMenu("" + config.BRAND_NAME + ": Copy user ID", () => {
      navigator.clipboard.writeText(fields.userId);
      alert("User ID copied to clipboard.");
    });
  }
  return await new Promise((resolve2, reject) => {
    request({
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
        } catch (err) {
          reject(err);
        }
      },
      onerror: (response) => {
        reject(new Error("Network error during authentication."));
      },
    });
  });
}
/* dqsEyjK → IdDmEq */
async function edgenuityId() {
  return createAccountLookups().edgenuityId();
}
/* neUuFoA → JFSKxv */
async function edgenuityProfile() {
  return createAccountLookups().edgenuityProfile();
}
/* oduX9s1 → hnHT_mX */
async function edmentumProfile() {
  return createAccountLookups().edmentumProfile();
}
let state135 = null;
/* AGw7282 → anXem7q */
async function loadProfile() {
  if (state135) {
    return state135;
  }
  state135 = (async () => {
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
  state135.catch(() => {
    state135 = null;
  });
  return state135;
}
/* GN1Wzx → jkKMVN */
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
    } catch (error) {
      lastError = error;
      attempt++;
      const value2 = Math.pow(2, attempt) * 100;
      await sleep(value2);
    }
  throw new Error(
    "Max retries reached: " + (lastError instanceof Error ? lastError.message : String(lastError)),
  );
}
const state136 = helper015("MYsXcm", 30, 60) * 1000;
/* VPLeEU → ZLHc38 */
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
/* I_V1Xo */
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
/* XX3kdE */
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
/* J_eOS7K → pPzDVF */
async function loginWithCache(options2, request, getValue2, setValue2, registerMenu, cacheOptions = {}) {
  if (request?.customBackend) return login(options2, request, registerMenu);
  const storageKey2 = cacheOptions.storageKey ?? "nexusAuthCache",
    ttlMs2 = cacheOptions.ttlMs ?? state136,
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
  const response = await login(options2, request, registerMenu);
  saveCache(setValue2, storageKey2, response, userId2, platform2);
  return response;
}
/* rx117Ie → P8S69k */
async function loadIcons() {
  const linkElement = document.createElement("link");
  linkElement.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css";
  linkElement.rel = "stylesheet";
  linkElement.type = "text/css";
  linkElement.crossOrigin = "anonymous";
  linkElement.referrerPolicy = "no-referrer";
  document.head.appendChild(linkElement);
}
/* U0ln2R → ch16ZGU */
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
/* lzcLfz0 → Fxk37H */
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
/* KXA1O09 */
function helper137(arg1, arg2) {
  const value2 = String(arg1.GM_getValue(arg2, "false")),
    value3 = value2 === "true",
    element2 = document.querySelector(".feature#" + arg2);
  if (element2) {
    return element2.classList.contains("on") && value3;
  }
  return value3;
}
/* Rra43p → QFMXD5 */
function helper138(arg1, arg2, arg3 = false) {
  const element2 = document.getElementById(arg2);
  if (element2) {
    element2.classList.remove("on");
  }
  if (!arg3) {
    arg1.GM_setValue(arg2, false);
  }
}
/* cKNy1l */
function helper139(arg1, arg2) {
  let value2;
  return (...args) => {
    clearTimeout(value2);
    value2 = setTimeout(() => {
      return arg1(...args);
    }, arg2);
  };
}
/* dJQf3e */
function helper140(arg1) {
  if (!arg1) {
    return false;
  }
  const value2 =
    arg1.getClientRects().length > 0 &&
    window.getComputedStyle(arg1).display !== "none" &&
    window.getComputedStyle(arg1).visibility !== "hidden";
  return value2;
}
/* KdeLXo → w9eS6c */
async function helper141(arg1) {
  return new Promise((resolve2) => {
    return setTimeout(resolve2, arg1);
  });
}
/* TNTrOu */
function helper142(arg1) {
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
/* p0f6uQ9 */
function helper143(arg1) {
  return document.getElementById(arg1);
}
/* XFxLGT */
function helper144(arg1) {
  const value2 = helper143(arg1);
  if (!value2) {
    throw new Error('Required element with id "' + arg1 + '" not found');
  }
  return value2;
}
/* gVIxqWV → KWYZpv4 */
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
/* wNzP7a0 */
function helper145(arg1, arg2, arg3, arg4) {
  let value2 = arg1 * 1000;
  let value3 = arg2 * 1000;
  if (arg3 === "mins") {
    value2 *= 60;
  } else {
    if (arg3 === "hrs") {
      value2 *= helper015("MYsXcm", 60, 60);
    }
  }
  if (arg4 === "mins") {
    value3 *= 60;
  } else {
    if (arg4 === "hrs") {
      value3 *= helper015("MYsXcm", 60, 60);
    }
  }
  const value4 = Math.floor(Math.random() * (value3 - value2 + 1)) + value2;
  return value4;
}
/* i1NfpZ → ybd2Ps */
async function helper146(arg1) {
  try {
    return await JSON.parse(arg1);
  } catch (e) {
    return false;
  }
}
const state147 = ["edgenuity:", "edmentum:"],
  state148 = new Set(["nexusBetaChannel", "ownedBackendSessionsV1"]);
/* A6ZXZ2 */
function helper149(arg1, arg2) {
  const value2 = "" + arg1 + ":",
    value3 = "" + value2 + "__nsMigrated",
    handler = (arg12) => {
      return state147.some((item) => {
        return arg12.startsWith(item);
      });
    },
    handler2 = (arg12) => {
      return state148.has(arg12) ? arg12 : value2 + arg12;
    };
  try {
    if (!arg2.getValue(value3, false)) {
      for (const item of arg2.listValues()) {
        if (handler(item) || state148.has(item)) {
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
  constructor(arg1, arg2, arg3, arg4 = helper144("collapseButton")) {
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
        get umJDx9b() {
          return value2;
        },
      };
      return helper127(args, options2);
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
        get Vr0Arw() {
          return value2;
        },
        set Vr0Arw(arg1) {
          value2 = arg1;
        },
      };
      return helper126(args, options2);
    });
    this.ctx.GM_addValueChangeListener("menuTop", function (...args) {
      var options2 = {
        get OhBTP9() {
          return value2;
        },
        set OhBTP9(arg1) {
          value2 = arg1;
        },
      };
      return helper125(args, options2);
    });
    const value5 = this.ctx.GM_getValue("menuCollapsed", false);
    this.menu.classList.toggle("collapsed", value5);
    this.collapseButton.innerHTML = '<i class="fas fa-chevron-' + (value5 ? "right" : "left") + '"></i>';
    this.ctx.GM_addValueChangeListener("menuCollapsed", function (...args) {
      var options2 = {
        get zqYM4P() {
          return value2;
        },
        set zqYM4P(arg1) {
          value2 = arg1;
        },
      };
      return helper124(args, options2);
    });
    const value6 = this.ctx.GM_getValue("menuHidden", false);
    this.menu.style.display = value6 ? "none" : "";
    this.ctx.GM_addValueChangeListener("menuHidden", function (...args) {
      var options2 = {
        get uDv5CC2() {
          return value2;
        },
        set uDv5CC2(arg1) {
          value2 = arg1;
        },
      };
      return helper123(args, options2);
    });
  }
  attachEventListeners() {
    let value2 = this.self;
    mountEdgyx(this.menu,(left,top)=>{this.ctx.GM_setValue("menuLeft",left);this.ctx.GM_setValue("menuTop",top);});
    this.collapseButton.addEventListener("click", function (...event) {
      var options2 = {
        get OfeSj1j() {
          return value2;
        },
        set OfeSj1j(arg1) {
          value2 = arg1;
        },
      };
      return helper116(event, options2);
    });
    this.menu.addEventListener("click", function (...event) {
      var options2 = {
        get ktnLKuC() {
          return value2;
        },
      };
      return helper115(event, options2);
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
    window.addEventListener("resize", function (...event) {
      var options2 = {
        get mC1OIx() {
          return value2;
        },
      };
      return helper114(event, options2);
    });
  }
  addRipple(...args) {
    var options2 = {
      hh7K5M(...args2) {
        return helper113(...args2);
      },
    };
    return helper112(args, options2);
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
        get u6L14b() {
          return value2;
        },
        lrOOcil(...args) {
          return helper111(...args);
        },
      };
      return helper110(item, options2);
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
        get mXad8n() {
          return value2;
        },
        get qxOWGgn() {
          return autoAssessmentMinGradeRangeElement;
        },
        set qxOWGgn(arg1) {
          autoAssessmentMinGradeRangeElement = arg1;
        },
        get bPLUAy() {
          return autoAssessmentMaxGradeRangeElement;
        },
        DRQXYe(...args2) {
          return helper109(...args2);
        },
        DLvjAsb(...args2) {
          return helper108(...args2);
        },
        kRz8x3O(...args2) {
          return helper107(...args2);
        },
      };
      return helper106(args, options2);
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
        get EerrE5d() {
          return videoControlsSkipperElement;
        },
        get QmKTc8Y() {
          return videoControlsSpeedElement;
        },
        set QmKTc8Y(arg1) {
          videoControlsSpeedElement = arg1;
        },
        get tRNRfT6() {
          return videoControlsSpeedContainerElement;
        },
        set tRNRfT6(arg1) {
          videoControlsSpeedContainerElement = arg1;
        },
      };
      return helper105(args, options2);
    };
    handler();
    videoControlsSkipperElement.addEventListener("change", function (...event) {
      var options2 = {
        get dZb5My() {
          return value2;
        },
        get vslJuVw() {
          return videoControlsSkipperElement;
        },
        Al_VIW(...args) {
          return handler(...args);
        },
      };
      return helper104(event, options2);
    });
    videoControlsSpeedElement.addEventListener("focus", function (...event) {
      var options2 = {
        get Zguz8Bd() {
          return videoControlsSpeedElement;
        },
        set Zguz8Bd(arg1) {
          videoControlsSpeedElement = arg1;
        },
      };
      return helper103(event, options2);
    });
    videoControlsSpeedElement.addEventListener("blur", function (...event) {
      var options2 = {
        get vAaqIP() {
          return videoControlsSpeedElement;
        },
        set vAaqIP(arg1) {
          videoControlsSpeedElement = arg1;
        },
        get zIZqaCX() {
          return value2;
        },
      };
      return helper102(event, options2);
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
      autoAdvanceDelayActivityTypeElement.addEventListener("change", function (...event) {
        var options2 = {
          get O7BANj() {
            return value2;
          },
          get aRnc1IL() {
            return autoAdvanceMinDelayElement;
          },
          set aRnc1IL(arg1) {
            autoAdvanceMinDelayElement = arg1;
          },
          get WjJfh2u() {
            return autoAdvanceMaxDelayElement;
          },
          set WjJfh2u(arg1) {
            autoAdvanceMaxDelayElement = arg1;
          },
          get O9WoXj() {
            return autoAdvanceMinDelayTimeElement;
          },
          set O9WoXj(arg1) {
            autoAdvanceMinDelayTimeElement = arg1;
          },
          get TpkBep() {
            return autoAdvanceMaxDelayTimeElement;
          },
          set TpkBep(arg1) {
            autoAdvanceMaxDelayTimeElement = arg1;
          },
        };
        return helper101(event, options2);
      });
    }
    let autoSubmitDelayActivityTypeElement = this.menu.querySelector("#autoSubmitDelayActivityType"),
      autoSubmitMinDelayElement = this.menu.querySelector("#autoSubmitMinDelay"),
      autoSubmitMaxDelayElement = this.menu.querySelector("#autoSubmitMaxDelay"),
      autoSubmitMinDelayTimeElement = this.menu.querySelector("#autoSubmitMinDelayTime"),
      autoSubmitMaxDelayTimeElement = this.menu.querySelector("#autoSubmitMaxDelayTime");
    if (autoSubmitDelayActivityTypeElement) {
      autoSubmitDelayActivityTypeElement.addEventListener("change", function (...event) {
        var options2 = {
          get _zii6c() {
            return value2;
          },
          get AGASQE() {
            return autoSubmitMinDelayElement;
          },
          set AGASQE(arg1) {
            autoSubmitMinDelayElement = arg1;
          },
          get fxIa2DL() {
            return autoSubmitMaxDelayElement;
          },
          set fxIa2DL(arg1) {
            autoSubmitMaxDelayElement = arg1;
          },
          get dc6qlL() {
            return autoSubmitMinDelayTimeElement;
          },
          set dc6qlL(arg1) {
            autoSubmitMinDelayTimeElement = arg1;
          },
          get rwHyTQo() {
            return autoSubmitMaxDelayTimeElement;
          },
          set rwHyTQo(arg1) {
            autoSubmitMaxDelayTimeElement = arg1;
          },
        };
        return helper100(event, options2);
      });
    }
    const autoAdvanceDelaysElement = this.menu.querySelector("#autoAdvanceDelays"),
      autoSubmitDelaysElement = this.menu.querySelector("#autoSubmitDelays"),
      filtered = [
        ...(autoAdvanceDelaysElement ? Array.from(autoAdvanceDelaysElement.children) : []),
        ...(autoSubmitDelaysElement ? Array.from(autoSubmitDelaysElement.children) : []),
      ].filter(function (...item) {
        var options2 = {};
        return helper099(item, options2);
      });
    filtered.forEach(function (...item) {
      var options2 = {
        pFod8Z(...args) {
          return helper130(...args);
        },
        nImLFg(...args) {
          return helper098(...args);
        },
      };
      return helper097(item, options2);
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
        return helper096(item, options2);
      });
    filtered.forEach(function (...item) {
      var options2 = {
        get Cf7C2qG() {
          return autoAdvanceDelayActivityTypeElement;
        },
        get TCJvkya() {
          return autoSubmitDelayActivityTypeElement;
        },
        get rbECgvJ() {
          return value2;
        },
        Wpx_7T(...args) {
          return helper130(...args);
        },
        Vu9n4mA(...args) {
          return helper095(...args);
        },
      };
      return helper094(item, options2);
    });
  }
  setupFeatureListeners() {
    const value2 = this.self;
    this.menu.querySelectorAll(".feature").forEach(function (...item) {
      var options2 = {
        get ZAw6T5() {
          return value2;
        },
        lXvoeKn(...args) {
          return helper130(...args);
        },
        IoslT1e(...args) {
          return helper093(...args);
        },
      };
      return helper092(item, options2);
    });
    this.menu.querySelectorAll(".select").forEach(function (...item) {
      var options2 = {
        get J07Zh_w() {
          return value2;
        },
        JijmC1f(...args) {
          return helper130(...args);
        },
        r8a6FAj(...args) {
          return helper091(...args);
        },
      };
      return helper090(item, options2);
    });
    let autoAssessmentMinGradeRangeElement = this.menu.querySelector("#autoAssessmentMinGradeRange"),
      autoAssessmentMaxGradeRangeElement = this.menu.querySelector("#autoAssessmentMaxGradeRange");
    if (autoAssessmentMinGradeRangeElement) {
      this.ctx.GM_addValueChangeListener("autoAssessmentMinGradeRange", function (...args) {
        var options2 = {
          get BJfYQC() {
            return autoAssessmentMinGradeRangeElement;
          },
          set BJfYQC(arg1) {
            autoAssessmentMinGradeRangeElement = arg1;
          },
        };
        return helper089(args, options2);
      });
    }
    if (autoAssessmentMaxGradeRangeElement) {
      this.ctx.GM_addValueChangeListener("autoAssessmentMaxGradeRange", function (...args) {
        var options2 = {
          get GgtMGY() {
            return autoAssessmentMaxGradeRangeElement;
          },
          set GgtMGY(arg1) {
            autoAssessmentMaxGradeRangeElement = arg1;
          },
        };
        return helper088(args, options2);
      });
    }
    this.setupDelayListeners("autoAdvanceMinDelay", "autoAdvanceMaxDelay");
    this.setupDelayListeners("autoSubmitMinDelay", "autoSubmitMaxDelay");
    this.ctx.GM_addValueChangeListener("censorPrivateInfoFeature", function (...args) {
      var options2 = {
        get fSLmA5() {
          return value2;
        },
      };
      return helper087(args, options2);
    });
    this.ctx.GM_addValueChangeListener("autoWriteFeature", function (...args) {
      var options2 = {
        get h9wCXzk() {
          return SharedState;
        },
      };
      return helper086(args, options2);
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
        get qVyoZ4b() {
          return element2;
        },
        set qVyoZ4b(arg12) {
          element2 = arg12;
        },
        get plzZ_Je() {
          return element3;
        },
      };
      return helper085(args, options2);
    });
    this.ctx.GM_addValueChangeListener(arg2, function (...args) {
      var options2 = {
        get IrmNwJ() {
          return element3;
        },
        set IrmNwJ(arg12) {
          element3 = arg12;
        },
        get uYWXYF() {
          return element2;
        },
      };
      return helper084(args, options2);
    });
  }
  removeCensoring(...args) {
    var options2 = {
      BDdNnZ(...args2) {
        return helper130(...args2);
      },
      JagT8aC(...args2) {
        return helper083(...args2);
      },
      geJTPBQ(...args2) {
        return helper082(...args2);
      },
    };
    return helper081(args, options2);
  }
  disableFeature(...args) {
    var options2 = {
      lDtzYB(...args2) {
        return helper130(...args2);
      },
      DZG5eU7(...args2) {
        return helper080(...args2);
      },
      UxI4ck(...args2) {
        return helper079(...args2);
      },
    };
    return helper078(args, options2);
  }
}
/* jmUea4 → ojuy63 */
async function createOverlay(context2, arg1, arg2, arg3) {
  const value2 = await getFeaturesMarkup(context2),
    value3 = helper152(arg2.isService),
    value4 = helper153(arg2.version, arg1);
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
/* ZC312_ → b60pR82 */
async function getFeaturesMarkup(context2, options2) {
  if (context2.customBackend) return context2.customBackend.asset("features-edmentum.html");
  const value2 = await fetch("" + context2.baseURL + "/static/" + "features-edmentum" + ".html").then(
    (arg1) => {
      return arg1.text();
    },
  );
  return value2;
}
/* P7EB6HN */
function helper152(arg1) {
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
/* OvkzEH */
function helper153(arg1, arg2) {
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
    "https://nexus-toolkit-155.celestialcaramel.chatgpt.site/download/" + `" target="_blank" rel="noopener noreferrer" class="about-link">
              <i class="fab fa-discord"></i>
              <span>Setup help</span>
              <i class="fas fa-external-link-alt about-link-arrow"></i>
            </a>
            <a href="` +
    "https://nexus-toolkit-155.celestialcaramel.chatgpt.site/" + `" target="_blank" rel="noopener noreferrer" class="about-link">
              <i class="fas fa-globe"></i>
              <span>Official Website</span>
              <i class="fas fa-external-link-alt about-link-arrow"></i>
            </a>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="about-footer">
        <span>Made with ❤️ by Luck & uninit :)</span>
      </div>
    </div>
  `
  );
}

/* qgVXa9d */
function helper154() {
  const nexustoastElement = document.querySelector(".nexustoast"),
    toastCloseElement = document.querySelector(".toast-close");
  if (!nexustoastElement || !toastCloseElement) {
    return;
  }
  toastCloseElement.addEventListener("click", () => {
    nexustoastElement.classList.remove("toast-show");
  });
}
/* BeXJHR → pPHyFk */
function showToast(message,duration=3000,kind="default"){
  renderEdgyxToast(document.querySelector(".nexustoast"),message,duration,kind);
}
/* uCXqmGr */
function helper155(arg1) {
  const nexustoastElement = document.querySelector(".nexustoast");
  if (!nexustoastElement) {
    return;
  }
  const nexustoastMessageElement = nexustoastElement.querySelector(".nexustoast-message");
  if (nexustoastMessageElement) {
    nexustoastMessageElement.textContent = arg1;
  }
}
/* EXSSgEW */
function helper156() {
  const nexustoastElement = document.querySelector(".nexustoast");
  if (!nexustoastElement) {
    return;
  }
  nexustoastElement.classList.remove("toast-show");
}
/* Wppsm6 */
function helper157() {
  const nexusmodalElement = document.querySelector("#nexusmodal"),
    nexusmodalCloseButtonElement = document.querySelector(".nexusmodal-close-button");
  if (!nexusmodalElement || !nexusmodalCloseButtonElement) {
    return;
  }
  nexusmodalElement.addEventListener("click", (event) => {
    if (event.target === nexusmodalElement) {
      nexusmodalElement.classList.remove("modal--show");
    }
  });
  nexusmodalCloseButtonElement.addEventListener("click", () => {
    nexusmodalElement.classList.remove("modal--show");
  });
  nexusmodalElement.addEventListener("transitionend", (event) => {
    const value2 = event;
    if (value2.propertyName === "opacity" && !nexusmodalElement.classList.contains("modal--show")) {
      nexusmodalElement.close();
    }
  });
}
/* Rrvrki8 → qT5S4js */
function showModal(title2, content, actions = []) {
  const nexusmodalElement = document.getElementById("nexusmodal"),
    nexusmodalTitleElement = document.getElementById("nexusmodal-title"),
    nexusmodalContentElement = document.getElementById("nexusmodal-content");
  if (!nexusmodalElement || !nexusmodalTitleElement || !nexusmodalContentElement) {
    return;
  }
  let nexusmodalButtonsElement = document.querySelector(".nexusmodal-buttons");
  nexusmodalTitleElement.textContent = title2;
  nexusmodalContentElement.innerHTML = content;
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
    this.themeToggle.addEventListener("click", function (...event) {
      var options2 = {
        get MBuCDl3() {
          return value2;
        },
      };
      return helper077(event, options2);
    });
    this.themeSelect.addEventListener("change", function (...event) {
      var options2 = {
        get lOWHPLb() {
          return ThemeSettings;
        },
        get _HUyMpa() {
          return value2;
        },
      };
      return helper076(event, options2);
    });
    this.ctx.GM_addValueChangeListener("darkModeEnabled", function (...args) {
      var options2 = {
        get WgkmHbd() {
          return value2;
        },
      };
      return helper075(args, options2);
    });
    this.ctx.GM_addValueChangeListener("selectedTheme", function (...args) {
      var options2 = {
        get HqJnOV() {
          return value2;
        },
        set HqJnOV(arg1) {
          value2 = arg1;
        },
        get kHHAxt7() {
          return ThemeSettings;
        },
      };
      return helper074(args, options2);
    });
  }
  setDarkMode(arg1) {
    this.darkStyleSheet.disabled = !arg1;
    document.body.classList.toggle("dark-mode", arg1);
  }
  static applyTheme(...args) {
    var options2 = {};
    return helper073(args, options2);
  }
}
const state159 = new Set([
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
/* WPcuA9h */
function helper160(arg1) {
  return state159.has(arg1);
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
/* VV7EQvK */
function helper161(arg1) {
  const options2 = {};
  for (const [iy3USIh, { min: L9THz3, max: U7NfJW, unit: azXFha_ }] of Object.entries(arg1)) {
    options2["autoSubmitMinDelay-" + iy3USIh] = String(L9THz3);
    options2["autoSubmitMaxDelay-" + iy3USIh] = String(U7NfJW);
    options2["autoSubmitMinDelayTime-" + iy3USIh] = azXFha_;
    options2["autoSubmitMaxDelayTime-" + iy3USIh] = azXFha_;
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
        ...helper161({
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
        ...helper161({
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
        ...helper161({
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
/* kG5_4S */
function helper162(arg1, arg2, arg3) {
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
        get SGPjJ1() {
          return value2;
        },
      };
      return helper072(args, options2);
    });
    this.fileInput?.addEventListener("change", function (...args) {
      var options2 = {
        get z0bmvn() {
          return value2;
        },
      };
      return helper071(args, options2);
    });
    const exportConfigBtnElement = document.getElementById("exportConfigBtn");
    exportConfigBtnElement?.addEventListener("click", function (...args) {
      var options2 = {
        get YHPADOw() {
          return value2;
        },
      };
      return helper070(args, options2);
    });
    const newConfigBtnElement = document.getElementById("newConfigBtn");
    newConfigBtnElement?.addEventListener("click", function (...args) {
      var options2 = {
        get aBg7NZW() {
          return value2;
        },
      };
      return helper069(args, options2);
    });
    document.querySelectorAll(".preset-btn").forEach(function (...item) {
      var options2 = {
        get yqJHxr() {
          return value2;
        },
        IOJp0Px(...args) {
          return helper130(...args);
        },
        HNJecDY(...args) {
          return helper068(...args);
        },
      };
      return helper067(item, options2);
    });
  }
  generateConfigId(...args) {
    var options2 = {};
    return helper066(args, options2);
  }
  getCurrentConfigData() {
    const value2 = this.ctx;
    return this.ctx.GM_listValues().reduce(function (...args) {
      var options2 = {
        get c9e1WWu() {
          return value2;
        },
        _YBVi9(...args2) {
          return helper160(...args2);
        },
      };
      return helper065(args, options2);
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
        get bBewNzJ() {
          return value3;
        },
        get sDiAvY() {
          return value2;
        },
        RYvzVuj(...args) {
          return helper160(...args);
        },
      };
      return helper064(item, options2);
    });
    value3.GM_setValue("activeConfigId", arg1.id);
    this.renderConfigList();
    showToast('\u2705 Applied "' + arg1.name + '"', 3000);
  }
  renameConfig(arg1, arg2) {
    const value2 = this.configs.find(function (...item) {
      var options2 = {
        get lr5Pc2() {
          return arg1;
        },
      };
      return helper063(item, options2);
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
        get _Eecfk() {
          return arg1;
        },
      };
      return helper062(item, options2);
    });
    this.saveSavedConfigs();
    this.renderConfigList();
    showToast("\uD83D\uDDD1\uFE0F Config deleted", 3000);
  }
  updateConfig(arg1) {
    const value2 = this.configs.find(function (...item) {
      var options2 = {
        get XAtGPC() {
          return arg1;
        },
      };
      return helper061(item, options2);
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
    helper162(this.ctx, this.platform, arg1);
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
          get yg2gTD() {
            return value3;
          },
          get uftJgMq() {
            return value2;
          },
        };
        return helper060(item, options2);
      })
      .join("");
    this.configList.querySelectorAll(".config-item-btn").forEach(function (...item) {
      var options2 = {
        get py0SAge() {
          return value2;
        },
        nQubB7(...args) {
          return helper130(...args);
        },
        nzCRur(...args) {
          return helper059(...args);
        },
        F6XHUoB(...args) {
          return helper058(...args);
        },
      };
      return helper057(item, options2);
    });
    this.configList.querySelectorAll(".config-item").forEach(function (...item) {
      var options2 = {
        get OYwZV7t() {
          return value2;
        },
        x3O6OWg(...args) {
          return helper130(...args);
        },
        MY57zyq(...args) {
          return helper056(...args);
        },
        Nh1fNjG(...args) {
          return helper055(...args);
        },
      };
      return helper054(item, options2);
    });
  }
  startRename(arg1) {
    const value2 = this.self,
      value3 = this.configs.find(function (...item) {
        var options2 = {
          get M50sP_() {
            return arg1;
          },
        };
        return helper053(item, options2);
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
        get YU7ny6() {
          return inputElement;
        },
        get HuERdQ() {
          return value3;
        },
        get jNj7opm() {
          return value2;
        },
        get wnHmoD() {
          return arg1;
        },
      };
      return helper052(args, options2);
    };
    inputElement.addEventListener("blur", handler);
    inputElement.addEventListener("keydown", function (...event) {
      var options2 = {
        get NYGeB5() {
          return value2;
        },
        iVDhT7r(...args) {
          return handler(...args);
        },
      };
      return helper051(event, options2);
    });
    element2.textContent = "";
    element2.appendChild(inputElement);
    inputElement.focus();
    inputElement.select();
  }
  escapeHtml(...args) {
    var options2 = {};
    return helper050(args, options2);
  }
  formatDate(...args) {
    var options2 = {};
    return helper049(args, options2);
  }
  downloadFile(...args) {
    var options2 = {
      mhr8_o(...args2) {
        return helper048(...args2);
      },
    };
    return helper047(args, options2);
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
        get PgfBaZt() {
          return value3;
        },
        get HUkEABi() {
          return value2;
        },
        get wxzn8MU() {
          return value5;
        },
        get SrhgaWj() {
          return config;
        },
        DBHgJo(...args2) {
          return helper130(...args2);
        },
        NY6kf7(...args2) {
          return helper160(...args2);
        },
        MO3tvR(...args2) {
          return helper046(...args2);
        },
        xwsFq0(...args2) {
          return helper045(...args2);
        },
        iOfA36S(...args2) {
          return showToast(...args2);
        },
      };
      return helper044(args, options2);
    };
    value4.readAsText(value3);
    arg1.target.value = "";
  }
  saveConfig() {
    const value2 = this.ctx,
      value3 = this.ctx.GM_listValues().reduce(function (...args) {
        var options2 = {
          get WWz1Y8() {
            return value2;
          },
          RCYJRCM(...args2) {
            return helper160(...args2);
          },
        };
        return helper043(args, options2);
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
    return helper042(args, options2);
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
        get rBlYJVE() {
          return value2;
        },
        mdY5eA7(...args) {
          return helper041(...args);
        },
      };
      return helper040(item, options2);
    });
  }
  activateTab(arg1, arg2) {
    this.tabButtons.forEach(function (...item) {
      var options2 = {};
      return helper039(item, options2);
    });
    this.tabContents.forEach(function (...item) {
      var options2 = {};
      return helper038(item, options2);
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
        get JvCBaP() {
          return value2;
        },
      };
      return helper037(args, options2);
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
    this.removeButton.addEventListener("click", async function (...event) {
      var options2 = {
        get O66ZjC() {
          return value2;
        },
      };
      return helper036(event, options2);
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
            get Y6cfgAw() {
              return key2;
            },
            get Xttm9Og() {
              return value2;
            },
            set Xttm9Og(arg1) {
              value2 = arg1;
            },
            k0eEg1(...args) {
              return decryptMessage(...args);
            },
            TQF0vY(...args) {
              return showModal(...args);
            },
          };
          return helper035(response, options3);
        },
      });
    } catch (error) {
      this.removeButton.disabled = false;
      console.error("" + config.BRAND_NAME + ": Error removing service key:", error);
      showModal("An error occurred.", "Failed to remove service key. Please try again.");
      throw error;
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
    this.onBlur = function kxCpux(...event) {
      var options2 = {
        get hROyT7G() {
          return value2;
        },
        set hROyT7G(arg1) {
          value2 = arg1;
        },
        get uCBFdJq() {
          return focusWarningShownSetting;
        },
        HOF6S47(...args) {
          return showModal(...args);
        },
        Xp7F8h(...args) {
          return helper019(...args);
        },
        ycUMMJ(...args) {
          return helper018(...args);
        },
      };
      return helper017(event, options2);
    };
    window.addEventListener("blur", this.onBlur);
  }
}
/* BNWkZJ → UGkXQ_ */
async function mountMenu(arg1, arg2, arg3) {
  const date = new Date(arg2.expiresAt),
    value2 = arg2.expiresAt == null ? {mmddyyyy:"Never",hhmmpm:"—"} : helper142(date),
    value3 = await createOverlay(arg1, arg3, arg2, value2);
  document.body.insertAdjacentHTML("beforeend", value3);
  const value4 = helper144("nexusmenu"),
    value5 = helper144("menuHeader");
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
/* IsWGLqW */
function helper168(arg1, arg2, arg3) {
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
  const value3 = parts.includes("ctrl") || parts.includes("control");
  const value4 = parts.includes("shift");
  const value5 = parts.includes("alt");
  const value6 = parts.includes("meta") || parts.includes("cmd") || parts.includes("command");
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
/* srQTRu */
function helper169(arg1) {
  const handler = () => {
    arg1.GM_setValue("menuHidden", !arg1.GM_getValue("menuHidden", false));
  };
  helper168("ctrl+alt+d", handler);
  helper168("ctrl+shift+d", handler);
  helper168("ctrl+alt+a", () => {
    arg1.GM_listValues().forEach((item) => {
      arg1.GM_setValue(item, undefined);
    });
    document.getElementById("nexusmenu").style.display = "none";
  });
}
let state170 = false;
/* uSOQcw */
function helper171() {
  if (state170) {
    return;
  }
  state170 = true;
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
        const items = ["pointerdown", "keydown"],
          handler = () => {
            void value3.resume().catch(() => {});
            for (const item of items) document.removeEventListener(item, handler, true);
          };
        for (const item of items) document.addEventListener(item, handler, true);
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
/* aD8vsa */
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
let state172 = ".modal-body",
  state173 = ".modal-footer",
  state174 = ".activity-header",
  state175 = "#test-title",
  state176 = ".ui-dialog-title",
  state177 = ".ui-dialog-buttonset button",
  state178 = ".grade-panel.text-center",
  state179 = ".grade-text",
  state180 = "#mainContent",
  state181 = ".question-container",
  state182 = "#next-item-btn button",
  state183 = "#submit-test-btn button",
  state184 = ".ui-dialog-buttonpane button.blue.ui-button",
  state185 = "button.level-assessment-start",
  state186 = "button.level-assessment-exit",
  state187 = ".mastery-test-start",
  state188 = ".mastery-test-exit",
  state189 = ".wrs_editor",
  state190 = "#review-mode-banner",
  state191 = "#save-session-btn button",
  state192 = "button.quiz-start",
  state193 = "button.quiz-exit",
  state194 = ".player-button.worksheets-submit",
  state195 = ".player-button.worksheets-next",
  state196 = ".player-button.worksheets-endsession",
  state197 = "#practice-results",
  state198 = "#exit-session-btn button",
  state199 = ".ui-dialog-buttonpane button.green.ui-button",
  state200 = ".select-all-button",
  state201 = "#start-practice",
  state202 = ".unit-button",
  state203 = ".main-wrapper.flex",
  state204 = "lrn-activity-item",
  state205 = '[icontype="play"], a[lrn-button]:not([icontype])',
  state206 = ".arrow",
  state207 = "button.tutorial-nav-next",
  state208 = "button.tutorial-nav-exit",
  state209 = ".tutorial-toc-sections",
  state210 = ".topic-text",
  state211 = "#new-response-button",
  state212 = ".panel-body.response-editor",
  state213 = ".post-submit-button",
  state214 = ".close-page-action",
  state215 = "#submit-for-scoring-button";
/* kH2YcJ */
function helper216(arg1) {
  const value2 = SharedState.getInstance().get("inactivityTimeout");
  if (value2) {
    clearTimeout(value2);
  }
  SharedState.getInstance().set(
    "inactivityTimeout",
    setTimeout(() => {
      if (helper137(arg1, "preventLogoutFeature")) {
        return (window.location.href = window.location.href);
      }
    }, 120000),
  );
  const element2 = document.querySelector(state172);
  if (element2 && helper140(element2) && element2.innerText.includes("session times out")) {
    const element3 = document.querySelector(state173),
      buttonElement = element3.querySelector("button");
    if (buttonElement) {
      buttonElement.click();
    }
  }
}
/* bXOVFsE */
function helper217(arg1) {
  const value2 = SharedState.getInstance().get("inactivityTimeout");
  if (value2) {
    clearTimeout(value2);
  }
  SharedState.getInstance().set(
    "inactivityTimeout",
    setTimeout(() => {
      if (helper137(arg1, "preventLogoutFeature")) {
        return window.location.reload();
      }
    }, 120000),
  );
}
/* KjZdnU */
function helper218(arg1) {
  const inActivityMessageElement = document.getElementById("inActivityMessage");
  if (!inActivityMessageElement || !helper140(inActivityMessageElement)) {
    return;
  }
  const timerStayElement = inActivityMessageElement.querySelector("#timerStay");
  if (timerStayElement) {
    timerStayElement.click();
  }
}
/* ZcHXw2 */
function scheduleAdvance(arg1, arg2, arg3) {
  const value2 = SharedState.getInstance().get("isAutoAdvanceScheduled");
  if (value2) {
    return;
  }
  SharedState.getInstance().set("isAutoAdvanceScheduled", true);
  helper217(arg1);
  const value3 = "default",
    handler = (arg12, arg22) => {
      const value13 = "" + arg12 + "-" + value3,
        value14 = arg1.GM_getValue(value13, undefined);
      if (value14 !== undefined) {
        return value14;
      }
      {
        return arg1.GM_getValue(arg12, arg22);
      }
    },
    value4 = handler("autoAdvanceMinDelayTime", "sec"),
    value5 = handler("autoAdvanceMaxDelayTime", "sec"),
    value6 = handler("autoAdvanceMinDelay", 0),
    value7 = handler("autoAdvanceMaxDelay", 0),
    value8 = helper145(value6, value7, value4, value5);
  let value9 = value8;
  const value10 = arg1.GM_getValue("autoAdvanceShowTimer", "false") === "true";
  if (value10 && value8 > 0) {
    showToast("Advancing in " + Math.ceil(value9 / 1000) + " seconds...", -1);
  }
  const value11 = Date.now() + value8,
    value12 = workerInterval(() => {
      helper217(arg1);
      value9 = Math.max(0, value11 - Date.now());
      if (value10 && value8 > 0) {
        helper155("Advancing in " + Math.ceil(value9 / 1000) + " seconds...");
      }
      if (value9 <= 0) {
        helper156();
        value12();
        SharedState.getInstance().set("isAutoAdvanceScheduled", false);
        arg2();
      }
    }, 100);
}
/* dJYTXkz → t2nK8E */
async function helper219(arg1, arg2, arg3) {
  if (helper220()) {
    return;
  }
  helper221(true);
  return scheduleAdvance(arg1, () => {
    arg2.click();
  });
}
/* nQgtKU */
function helper220() {
  return SharedState.getInstance().get("alreadyRedirecting") || false;
}
/* ycIfBUl */
function helper221(arg1) {
  SharedState.getInstance().set("alreadyRedirecting", arg1);
  setTimeout(() => {
    SharedState.getInstance().set("alreadyRedirecting", false);
  }, 2500);
}
/* FYw0i0b → _tyfDB */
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
      value5 *= helper015("MYsXcm", 60, 24);
    }
  }
  if (value4 === "mins") {
    value6 *= 60;
  } else {
    if (value4 === "hrs") {
      value6 *= helper015("MYsXcm", 60, 24);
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
  const value8 = Date.now() + value7,
    value9 = workerInterval(() => {
      helper217(arg1);
      if (!helper137(arg1, "autoSubmitFeature")) {
        if (arg5) {
          helper156();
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
          helper156();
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
        helper155("Submitting in (" + Math.ceil(value7 / 1000) + "s)");
      }
      if (arg6) {
      }
      if (value7 <= 0) {
        if (arg5) {
          helper156();
        }
        value9();
        handler();
        return;
      }
    }, 100);
}
/* _F_RqIY → USOxxP */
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
/* hWQ7NLm */
function helper222() {
  const value2 = require("launchModel");
  return {
    ItemSummaries: value2.LaunchInfo.ItemsToDeliver,
    AssignmentContext: value2.LaunchInfo.AssignedAssessment,
  };
}
/* W3DctWS */
function helper223() {
  const value2 = require("DeliveryManifest");
  return value2;
}
/* oz6vrv */
function helper224(arg1) {
  const value2 = arg1,
    items = [];
  if (Array.isArray(value2?.ItemSummaries)) {
    for (const item of value2.ItemSummaries)
      if (item?.ItemId != null) {
        items.push(item.ItemId);
      }
  }
  if (Array.isArray(value2?.Elements)) {
    for (const item of value2.Elements)
      if (item?.ItemId != null) {
        items.push(item.ItemId);
      }
  }
  return [...new Set(items.map(String).filter(id => id.trim() !== ""))];
}
/* m7gv1w → YJsDI3 */
async function fetchEdmentumAnswers(arg1, arg2) {
  const value2 = helper224(arg2);
  if (value2.length === 0) {
    return [];
  }
  const value3 = await requestJson(arg1, "/api/answers/edmentum/fetch", {
    questionIds: value2,
  });
  if (!value3 || value3.error) {
    throw new Error(value3?.message || "Failed to fetch answers from backend");
  }
  if (value3.answers != null && !Array.isArray(value3.answers)) {
    throw new Error("Invalid answer list returned by backend");
  }
  return value3.answers ?? [];
}
// Backend IDs may be JSON numbers or strings; match the complete page ID.
function selectEdmentumAnswers(answers, questionId) {
  if (questionId == null || String(questionId).trim() === "") return [];
  return answers.filter(answer => answer?.questionId != null && String(answer.questionId) === String(questionId));
}
/* Vsl7S4l */
function helper225(arg1, arg2) {
  const value2 = window.jQuery || window.$,
    value3 = value2('.draggable-item[data-identifier="' + arg1 + '"]'),
    value4 = value2('.droppable[data-position="' + arg2 + '"]'),
    value5 = value4.data("uiDroppable");
  if (!value5) {
    return;
  }
  value2.ui.ddmanager.current = {
    element: value3,
    currentItem: value3,
    offset: value3.offset(),
    positionAbs: value3.offset(),
    helperProportions: {
      width: value3.outerWidth(),
      height: value3.outerHeight(),
    },
    options: {},
  };
  value5._drop(value2.Event("mouseup"));
}
/* ugUZ41 */
function helper226(arg1, arg2) {
  let element2 = document.querySelector(
    '.draggable-item[data-identifier="' + arg1 + '"]:not([data-dropped="true"])',
  );
  if (!element2) {
    element2 = document.querySelector('.draggable-item[data-identifier="' + arg1 + '"]');
  }
  const element3 = document.querySelector('.droppable[data-identifier="' + arg2 + '"]');
  if (!element2 || !element3) {
    return;
  }
  const bounds = element2.getBoundingClientRect(),
    bounds2 = element3.getBoundingClientRect(),
    value2 = bounds.left + bounds.width / 2,
    value3 = bounds.top + bounds.height / 2,
    value4 = bounds2.left + bounds2.width / 2,
    value5 = bounds2.top + bounds2.height / 2,
    handler = (arg12, arg22, arg3, arg4) => {
      arg4.dispatchEvent(
        new MouseEvent(arg12, {
          bubbles: true,
          cancelable: true,
          view: window,
          clientX: arg22,
          clientY: arg3,
          button: 0,
        }),
      );
    };
  handler("mousedown", value2, value3, element2);
  handler("mousemove", value2 + 6, value3 + 6, document);
  handler("mousemove", value4, value5, document);
  handler("mousemove", value4, value5, document);
  handler("mouseup", value4, value5, element3);
}
/* l16RHED */
function helper227(arg1, arg2) {
  const value2 = window.jQuery || window.$,
    value3 = value2('[data-identifier="' + arg1 + '"]'),
    value4 = value2('[data-identifier="' + arg2 + '"]')
      .closest("ul")
      .find(".droppable"),
    value5 = value4.data("uiDroppable");
  if (!value3.length || !value5) {
    return;
  }
  value2.ui.ddmanager.current = {
    element: value3,
    currentItem: value3,
    offset: value3.offset(),
    positionAbs: value3.offset(),
    helperProportions: {
      width: value3.outerWidth(),
      height: value3.outerHeight(),
    },
    options: {},
  };
  value5._drop(value2.Event("mouseup"));
}
/* Kk7fNVi → SqOx84 */
async function interactWithCanvas(arg1, arg2) {
  const canvasPaperCanvasElement = arg1.querySelector("canvas.paperCanvas");
  if (!canvasPaperCanvasElement) {
    return;
  }
  const value2 = arg2?.correctAnswerElements?.[0];
  if (!value2) {
    return;
  }
  const value3 =
    typeof globalThis.unsafeWindow !== "undefined" && globalThis.unsafeWindow
      ? globalThis.unsafeWindow
      : window;
  for (let index = 0; index < 8000; index += 150) {
    const value4 = value3?.paper?.projects;
    if (
      Array.isArray(value4) &&
      value4.some((item) => {
        return item?.view?.element === canvasPaperCanvasElement;
      })
    ) {
      break;
    }
    await new Promise((resolve2) => {
      return setTimeout(resolve2, 150);
    });
  }
  await new Promise((resolve2) => {
    return setTimeout(resolve2, 500);
  });
  const count = 250,
    bounds = canvasPaperCanvasElement.getBoundingClientRect(),
    handler = (arg12) => {
      return {
        clientX: Math.round(bounds.left + bounds.width / 2 + (arg12.X - count)),
        clientY: Math.round(bounds.top + bounds.height / 2 + (arg12.Y - count)),
      };
    },
    handler2 = (arg12) => {
      const element2 = arg1.querySelector(arg12);
      if (!element2) {
        return false;
      }
      if (!element2.classList.contains("active")) {
        element2.click();
      }
      return true;
    },
    handler3 = (arg12, arg22) => {
      return new MouseEvent(arg12, {
        bubbles: true,
        cancelable: true,
        view: window,
        button: 0,
        buttons: arg12 === "mouseup" ? 0 : 1,
        clientX: arg22.clientX,
        clientY: arg22.clientY,
      });
    },
    handler4 = (arg12, arg22) => {
      canvasPaperCanvasElement.dispatchEvent(handler3(arg12, arg22));
      if (arg12 !== "mousedown") {
        document.dispatchEvent(handler3(arg12, arg22));
      }
    },
    handler5 = (arg12) => {
      return new Promise((resolve2) => {
        return setTimeout(resolve2, arg12);
      });
    },
    handler6 = async (arg12, arg22) => {
      const value4 = handler(arg12),
        value5 = handler(arg22),
        count2 = 4;
      handler4("mousedown", value4);
      await handler5(20);
      for (let index = 1; index <= count2; index++) {
        const value6 = index / (count2 + 1);
        handler4("mousemove", {
          clientX: Math.round(value4.clientX + (value5.clientX - value4.clientX) * value6),
          clientY: Math.round(value4.clientY + (value5.clientY - value4.clientY) * value6),
        });
        await handler5(15);
      }
      handler4("mousemove", value5);
      await handler5(20);
      handler4("mouseup", value5);
      await handler5(80);
    },
    handler7 = async (arg12) => {
      const value4 = handler(arg12);
      handler4("mousedown", value4);
      await handler5(20);
      handler4("mouseup", value4);
      await handler5(80);
    },
    handler8 = async (arg12, arg22, arg3) => {
      if (arg22.length === 0) {
        return;
      }
      if (!handler2(arg12)) {
        return;
      }
      await handler5(100);
      await arg3();
    },
    filtered = (value2.Points ?? []).filter((item) => {
      return typeof item?.X === "number" && typeof item?.Y === "number";
    }),
    filtered2 = filtered.filter((item) => {
      return item?.PointType === "Open";
    }),
    filtered3 = filtered.filter((item) => {
      return item?.PointType !== "Open";
    }),
    filtered4 = (value2.KeyPoints ?? []).filter((item) => {
      return typeof item?.X === "number" && typeof item?.Y === "number";
    }),
    filtered5 = (value2.Lines ?? []).filter((item) => {
      return item?.A && item?.B && item?.LineType !== "Dashed";
    }),
    filtered6 = (value2.Lines ?? []).filter((item) => {
      return item?.A && item?.B && item?.LineType === "Dashed";
    }),
    filtered7 = (value2.Segments ?? []).filter((item) => {
      return item?.A && item?.B;
    }),
    filtered8 = (value2.Rays ?? []).filter((item) => {
      return item?.A && item?.B;
    }),
    filtered9 = (value2.HalfPlanes ?? [])
      .map((item) => {
        const value4 = item?.Line?.A ?? item?.A,
          value5 = item?.Line?.B ?? item?.B,
          value6 = item?.SidePoint ?? item?.AnchorPoint ?? item?.Anchor ?? item?.Point ?? item?.Side;
        return {
          lineA: value4,
          lineB: value5,
          anchor: value6,
        };
      })
      .filter((item) => {
        return (
          item.lineA &&
          item.lineB &&
          item.anchor &&
          typeof item.anchor.X === "number" &&
          typeof item.anchor.Y === "number"
        );
      });
  await handler8(".modeButton.addPoint", filtered3, async () => {
    for (const item of filtered3) await handler7(item);
  });
  await handler8(".modeButton.addOpenPoint", filtered2, async () => {
    for (const item of filtered2) await handler7(item);
  });
  await handler8(".modeButton.addKeyPoint", filtered4, async () => {
    for (const item of filtered4) await handler7(item);
  });
  await handler8(".modeButton.addSegment", filtered7, async () => {
    for (const item of filtered7) await handler6(item.A, item.B);
  });
  await handler8(".modeButton.addRay", filtered8, async () => {
    for (const item of filtered8) await handler6(item.A, item.B);
  });
  await handler8(".modeButton.addLine", filtered5, async () => {
    for (const item of filtered5) await handler6(item.A, item.B);
  });
  await handler8(".modeButton.addDashedLine", filtered6, async () => {
    for (const item of filtered6) await handler6(item.A, item.B);
  });
  await handler8(".modeButton.addShading", filtered9, async () => {
    for (const item of filtered9) {
      const options2 = {
        X: (item.lineA.X + item.lineB.X) / 2,
        Y: (item.lineA.Y + item.lineB.Y) / 2,
      };
      await handler6(options2, item.anchor);
    }
  });
}
/* DdVipz */
function helper228() {
  const element2 = document.querySelector(state175);
  return element2 ? element2.textContent?.trim().toLowerCase() || null : null;
}
/* lPz4oX9 */
function helper229() {
  const value2 = helper228();
  if (!value2) {
    return null;
  }
  const value3 = value2.replace(new RegExp("[\\s-]", "g"), "");
  if (value3.includes("practice")) {
    return "practice";
  }
  if (value3.includes("endofcourse") || value3.includes("endofsemester")) {
    return "eoctest";
  }
  if (value3.includes("masterytest")) {
    return "masterytest";
  }
  if (value3.includes("posttest")) {
    return "posttest";
  }
  if (value3.includes("pretest") || value3.includes("quiz")) {
    return "pretest";
  }
  if (value3.includes("discussion")) {
    return "discussion";
  }
  if (value3.includes("exam")) {
    return "exam";
  }
  return null;
}
/* eC2SFV */
function helper230(arg1, arg2) {
  const handler = (arg12, arg22) => {
      const value9 = parseInt(
        String(arg12 ?? "")
          .replace("%", "")
          .trim(),
        10,
      );
      return Number.isFinite(value9) ? Math.min(100, Math.max(0, value9)) : arg22;
    },
    value2 = handler(arg1.GM_getValue("autoAssessmentMinGradeRange", "100%"), 100),
    value3 = handler(arg1.GM_getValue("autoAssessmentMaxGradeRange", "100%"), 100),
    value4 = Math.min(value2, value3),
    value5 = Math.max(value2, value3),
    length2 = arg2.length;
  if (length2 === 0) {
    return new Set();
  }
  const value6 = value4 + Math.floor(Math.random() * (value5 - value4 + 1));
  if (value6 >= 100) {
    return new Set();
  }
  const value7 = Math.min(length2, Math.round((length2 * (100 - value6)) / 100));
  if (value7 <= 0) {
    return new Set();
  }
  const value8 = arg2.map((item) => {
    return item.questionId;
  });
  for (let index = value8.length - 1; index > 0; index--) {
    const value9 = Math.floor(Math.random() * (index + 1));
    [value8[index], value8[value9]] = [value8[value9], value8[index]];
  }
  return new Set(value8.slice(0, value7));
}
/* ItAYpg */
function helper231(arg1, arg2) {
  const value2 = typeof arg2.correctAnswer === "string" ? arg2.correctAnswer.trim() : "",
    items = Array.from(arg1.querySelectorAll("input[data-identifier]")),
    value3 = items.find((item) => {
      return item.getAttribute("data-identifier") !== value2;
    });
  if (items.length > 1 && value3) {
    value3.click();
    return true;
  }
  const items2 = Array.from(arg1.querySelectorAll(".hottext-mc-span[name]")),
    value4 = items2.find((item) => {
      return item.getAttribute("name") !== value2;
    });
  if (items2.length > 1 && value4) {
    value4.click();
    return true;
  }
  const items3 = Array.from(arg1.querySelectorAll(".hotspot [data-identifier]")),
    value5 = items3.find((item) => {
      return item.getAttribute("data-identifier") !== value2;
    });
  if (items3.length > 1 && value5) {
    value5.click();
    return true;
  }
  return false;
}
/* Km9B6rq */
function helper232(arg1) {
  new Promise((resolve2) => {
    const handler = () => {
      const element2 = document.querySelector(state180);
      element2 && element2.children.length > 0
        ? resolve2({
            mainContentContainer: element2,
          })
        : setTimeout(handler, 200);
    };
    handler();
  }).then(async ({ mainContentContainer: arg12 }) => {
    let value2 = null;
    const value3 = helper228();
    let value4;
    if (value3 && value3.includes("practice")) {
      value4 = helper223();
    } else {
      value4 = helper222();
    }
    const value5 = await fetchEdmentumAnswers(arg1, value4),
      value6 = !!(value3 && value3.includes("practice")),
      value7 = value6 ? new Set() : helper230(arg1, value5),
      observer = new MutationObserver((arg13) => {
        const value10 = Array.from(arg12.children).find((item) => {
          return item.style.display === "block";
        });
        if (value10 && value10 !== value2) {
          value2 = value10;
          value8();
        }
      }),
      value8 = helper139(async () => {
        if (!helper137(arg1, "autoAnswerFeature")) {
          return;
        }
        if (value2) {
          const element2 = value2.querySelector(state181);
          if (!element2 || element2.children.length < 1) {
            return value8();
          }
          const attribute = element2.getAttribute("data-ed-id"),
            filtered = selectEdmentumAnswers(value5, attribute);
          if (filtered.length > 0) {
            const value11 = filtered[0],
              value12 = value7.has(value11.questionId) && helper231(value2, value11);
            if (!value12) {
              switch (value11.type) {
                case "MULTIPLE_CHOICE": {
                  const value18 = !!value2.querySelector('[data-ed-tmpl="/widgets/Hotspot"]');
                  let value19 = null;
                  if (Array.isArray(value11.correctAnswer)) {
                    value19 = value11.correctAnswer.map(String);
                  } else {
                    if (typeof value11.correctAnswer === "string") {
                      const trimmed2 = value11.correctAnswer.trim();
                      if (new RegExp("^\\[", "").test(trimmed2)) {
                        try {
                          const parsed = JSON.parse(trimmed2);
                          if (Array.isArray(parsed)) {
                            value19 = parsed.map(String);
                          }
                        } catch {}
                      } else {
                        if (trimmed2.includes(",")) {
                          value19 = trimmed2.split(",").map((item) => {
                            return item.trim();
                          });
                        } else {
                          if (value18 && trimmed2) {
                            value19 = [trimmed2];
                          }
                        }
                      }
                    }
                  }
                  if (value18 && value19 && value19.length > 0) {
                    for (const item of value19) {
                      const element7 = value2.querySelector('[data-identifier="' + item + '"]');
                      if (element7) {
                        element7.click();
                      }
                    }
                    break;
                  }
                  if (
                    typeof value11.correctAnswer !== "string" ||
                    new RegExp("^[\\[{]", "").test(value11.correctAnswer.trim())
                  ) {
                    if (
                      typeof value11.correctAnswer === "string" &&
                      new RegExp("^\\{", "").test(value11.correctAnswer.trim())
                    ) {
                      try {
                        const parsed = JSON.parse(value11.correctAnswer);
                        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
                          if (
                            parsed.correctAnswerElements &&
                            value2.querySelector('[data-ed-tmpl="/widgets/DrawingGrid"]')
                          ) {
                            await interactWithCanvas(value2, parsed);
                            break;
                          }
                          if (value2.querySelector(".graphic-gap-match")) {
                            await pollCondition(
                              () => {
                                return !!value2.querySelector(".draggable-item[data-identifier]");
                              },
                              {
                                interval: 100,
                                timeout: 10000,
                              },
                            ).catch(() => {});
                            for (const [j3yLNAK, XZFunpk] of Object.entries(parsed))
                              for (const Wdsgjo of String(XZFunpk).split(",")) {
                                helper226(Wdsgjo.trim(), j3yLNAK);
                                await helper141(250);
                              }
                            break;
                          }
                          if (value2.querySelector(".matched-pairs")) {
                            for (const item of Object.values(parsed)) {
                              const BEEIODC = String(item).split(",");
                              if (BEEIODC.length < 2) {
                                continue;
                              }
                              helper227(BEEIODC[1].trim(), BEEIODC[0].trim());
                            }
                            break;
                          }
                        }
                      } catch {}
                    }
                    console.warn(
                      "Nexus: MULTIPLE_CHOICE answer has structured shape, skipping:",
                      value11,
                    );
                    break;
                  }
                  const element5 = value2.querySelector(
                    'input[data-identifier="' + value11.correctAnswer + '"]',
                  );
                  if (element5) {
                    selectAnswerInput(element5);
                    break;
                  }
                  const trimmed = value11.correctAnswer.trim(),
                    element6 = value2.querySelector(
                      '.hottext-mc-span[name="' +
                        trimmed +
                        '"], .hottext-mr-span[name="' +
                        trimmed +
                        '"]',
                    );
                  if (element6) {
                    element6.click();
                  }
                  break;
                }
                case "HOTSPOT_MULTIPLE_CHOICE":
                  const element3 = value2.querySelector(
                    '[data-identifier="' + value11.correctAnswer + '"]',
                  );
                  if (element3) {
                    element3.click();
                  }
                  break;
                case "INLINE_CHOICE":
                  const value13 = await helper146(value11.correctAnswer);
                  if (!value13) {
                    showModal("Internal Error", "Failed to answer select question.");
                    return;
                  }
                  for (const item of value13) {
                    const element5 = value2.querySelector('select[name="' + item.identifier + '"]');
                    if (element5) {
                      setAnswerFieldValue(element5, item.value);
                    }
                  }
                  break;
                case "TEXT_ENTRY":
                  const value14 = await helper146(value11.correctAnswer);
                  if (!value14) {
                    showModal("Internal Error", "Failed to answer text entry question.");
                    return;
                  }
                  const items = Array.from(
                    new Map(
                      value14.map((item) => {
                        return [item.identifier, item];
                      }),
                    ).values(),
                  );
                  for (const item of items) {
                    const element5 = value2.querySelector('input[name="' + item.identifier + '"]');
                    if (element5) {
                      setAnswerFieldValue(element5, item.value);
                    }
                  }
                  break;
                case "HOTSPOT_MULTI_RESPONSE":
                case "HOTSPOT_MULTIPLE_RESPONSE": {
                  const value18 = Array.isArray(value11.correctAnswer)
                    ? value11.correctAnswer.map(String)
                    : typeof value11.correctAnswer === "string"
                      ? value11.correctAnswer.split(",")
                      : [];
                  for (const item of value18) {
                    const element5 = value2.querySelector(
                      '[data-identifier="' + String(item).trim() + '"]',
                    );
                    if (element5) {
                      element5.click();
                    }
                  }
                  break;
                }
                case "MATCHING":
                  const value15 = await helper146(value11.correctAnswer);
                  if (!value15) {
                    showModal("Internal Error", "Failed to answer matching question.");
                    return;
                  }
                  for (const item of Object.values(value15)) {
                    const parts2 = item.split(","),
                      trimmed = parts2[0].trim(),
                      trimmed2 = parts2[1].trim();
                    helper227(trimmed2, trimmed);
                  }
                  break;
                case "EQUATION": {
                  let Sfnvhy = null;
                  if (Array.isArray(value11.correctAnswer)) {
                    Sfnvhy = String(value11.correctAnswer[0] ?? "");
                  } else {
                    if (typeof value11.correctAnswer === "string") {
                      const trimmed = value11.correctAnswer.trim();
                      if (trimmed.startsWith("[")) {
                        const value19 = await helper146(trimmed);
                        if (value19) {
                          Sfnvhy = String(value19[0] ?? "");
                        }
                      } else {
                        Sfnvhy = trimmed;
                      }
                    }
                  }
                  if (!Sfnvhy) {
                    showModal("Internal Error", "Failed to answer equation question.");
                    return;
                  }
                  const element5 = value2.querySelector(state189);
                  if (!element5) {
                    showModal("Internal Error", "Failed to find equation editor.");
                    return;
                  }
                  let value18 = null;
                  for (const item of Object.keys(element5))
                    try {
                      const value19 = element5[item];
                      if (
                        value19 &&
                        typeof value19 === "object" &&
                        typeof value19.setMathML === "function"
                      ) {
                        value18 = value19;
                        break;
                      }
                    } catch {}
                  if (!value18) {
                    showModal("Internal Error", "Failed to access equation editor instance.");
                    return;
                  }
                  value18.setMathML(Sfnvhy);
                  try {
                    value18.fireOnChange?.();
                    value18.onSubmit?.();
                  } catch {}
                  const inputWrsFocusElementElement = element5.querySelector("input.wrs_focusElement");
                  if (inputWrsFocusElementElement) {
                    inputWrsFocusElementElement.dispatchEvent(
                      new Event("input", {
                        bubbles: true,
                      }),
                    );
                    inputWrsFocusElementElement.dispatchEvent(
                      new Event("change", {
                        bubbles: true,
                      }),
                    );
                    inputWrsFocusElementElement.dispatchEvent(
                      new globalThis.FocusEvent("blur", {
                        bubbles: true,
                      }),
                    );
                  }
                  break;
                }
                case "MULTIPLE_RESPONSE": {
                  const uniqueValues = new Set(
                      value11.correctAnswer.split(",").map((item) => {
                        return item.trim();
                      }),
                    ),
                    filtered2 = Array.from(value2.querySelectorAll("input[data-identifier]")).filter(
                      (item) => {
                        return item.type === "checkbox";
                      },
                    );
                  if (filtered2.length > 0) {
                    for (const item of filtered2) {
                      const value18 = item.getAttribute("data-identifier") ?? "";
                      if (item.checked !== uniqueValues.has(value18)) {
                        item.click();
                      }
                    }
                    break;
                  }
                  const items2 = Array.from(
                    value2.querySelectorAll(".hottext-mr-span[name], .hottext-mc-span[name]"),
                  );
                  for (const item of items2) {
                    const value18 = item.getAttribute("name") ?? "",
                      value19 = item.getAttribute("aria-pressed") === "true";
                    if (value19 !== uniqueValues.has(value18)) {
                      item.click();
                    }
                  }
                  break;
                }
                case "HOTTEXT_MULTIPLE_CHOICE":
                  const element4 = value2.querySelector(
                    '.hottext-mc-span[name="' + value11.correctAnswer.trim() + '"]',
                  );
                  if (element4) {
                    element4.click();
                  }
                  break;
                case "HOTTEXT_MULTIPLE_RESPONSE":
                  const parts = value11.correctAnswer.split(",");
                  for (const item of parts) {
                    const element5 = value2.querySelector(
                      '.hottext-mr-span[name="' + item.trim() + '"]',
                    );
                    if (element5) {
                      element5.click();
                    }
                  }
                  break;
                case "SEQUENTIAL_RESPONSE":
                  const value16 = await helper146(value11.correctAnswer);
                  if (!value16) {
                    showModal("Internal Error", "Failed to answer sequential response question.");
                    return;
                  }
                  for (const [Wdsgjo, enmBun] of Object.entries(value16)) helper225(Wdsgjo, enmBun);
                  break;
                case "GRAPH": {
                  const value18 =
                    typeof value11.correctAnswer === "string" ? value11.correctAnswer.trim() : "";
                  if (!value18.startsWith("{")) {
                    showModal("Internal Error", "Failed to answer graph question.");
                    return;
                  }
                  try {
                    const parsed = JSON.parse(value18);
                    await interactWithCanvas(value2, parsed);
                  } catch {
                    showModal("Internal Error", "Failed to parse graph question answer.");
                    return;
                  }
                  break;
                }
                case "DRAG_AND_DROP":
                  const value17 = await helper146(value11.correctAnswer);
                  if (!value17) {
                    showModal("Internal Error", "Failed to answer drag and drop question.");
                    return;
                  }
                  for (const [j3yLNAK, XZFunpk] of Object.entries(value17))
                    for (const Wdsgjo of XZFunpk.split(",")) helper226(Wdsgjo.trim(), j3yLNAK);
                  break;
                default:
                  showModal(
                    "Unsupported Question Type",
                    "Question type " + value11.type + " is not supported by Nexus yet.",
                  );
                  return;
              }
            }
          } else {
            console.warn(
              "Nexus: No answer found for question " +
                attribute +
                ". Visible question ids: " +
                filtered.map((item) => {
                  return item.questionId;
                }),
            );
          }
          await new Promise((resolve2) => {
            return setTimeout(resolve2, 250);
          });
          const value10 = value2 === arg12.lastElementChild;
          if (helper137(arg1, "autoAdvanceFeature")) {
            if (helper229() === "practice") {
              const elements = document.querySelectorAll(state194),
                value11 = Array.from(elements).find((item) => {
                  return helper140(item);
                });
              if (value11 && helper140(value11)) {
                return scheduleAdvance(arg1, () => {
                  return value11.click();
                });
              }
            } else {
              if (!value10) {
                const element3 = document.querySelector(state182);
                if (element3 && helper140(element3)) {
                  return scheduleAdvance(arg1, () => {
                    return element3.click();
                  });
                }
              }
            }
          }
          if (value10 && helper229() !== "practice" && helper137(arg1, "autoSubmitFeature")) {
            const element3 = document.querySelector(state183);
            if (element3 && helper140(element3)) {
              scheduleSubmit(
                arg1,
                helper229(),
                async () => {
                  try {
                    element3.click();
                    await pollCondition(
                      () => {
                        const element5 = document.querySelector(state184);
                        return !!element5 && helper140(element5);
                      },
                      {
                        interval: 100,
                        timeout: 20000,
                      },
                    );
                    const element4 = document.querySelector(state184);
                    if (element4) {
                      element4.click();
                    }
                  } catch (err) {
                    showToast("\u26A0\uFE0F Auto-submit stalled \u2014 confirm manually.", 5000);
                    console.error("[autoAnswer] auto-submit failed:", err);
                  }
                },
                null,
                true,
              );
            }
          }
        }
      }, 200),
      value9 = Array.from(arg12.children).find((item) => {
        return item.style.display === "block";
      });
    if (value9) {
      value2 = value9;
    }
    if (helper137(arg1, "autoAnswerFeature")) {
      value8();
    }
    Array.from(arg12.children).forEach((item) => {
      observer.observe(item, {
        attributes: true,
        attributeFilter: ["style"],
      });
    });
  });
}
let state233 = null;
/* BIxya5z */
function helper234(arg1) {
  return state233 === arg1;
}
/* jHZuQob */
function helper235(arg1) {
  if (!document.location.href.includes("courseware-delivery")) {
    return;
  }
  if (SharedState.getInstance().get("isAutoTutorialRunning")) {
    return;
  }
  if (state233 === document.location.href) {
    return;
  }
  const value2 =
      typeof globalThis.unsafeWindow !== "undefined" && globalThis.unsafeWindow
        ? globalThis.unsafeWindow
        : window,
    value3 = value2.angular;
  if (!value3) {
    return;
  }
  SharedState.getInstance().set("isAutoTutorialRunning", true);
  try {
    const value4 = document.querySelector("[ng-app]") || document.body,
      value5 = value3.element(value4).injector()?.get("$rootScope")?.navigation;
    if (!value5 || typeof value5.ForceComplete !== "function") {
      return;
    }
    value5.enableForceCompletion = true;
    value5.ForceComplete();
    state233 = document.location.href;
  } catch {
  } finally {
    SharedState.getInstance().set("isAutoTutorialRunning", false);
  }
}
/* d_ri4D */
function helper236(arg1, arg2) {
  if (!arg2) {
    return;
  }
  const value2 = arg2;
  if (value2.dataset.nexusAdvanced === "1") {
    return;
  }
  value2.dataset.nexusAdvanced = "1";
  helper219(arg1, arg2);
}
/* nMdhfNm → QVNxcw */
async function launchAssignment(arg1) {
  const href2 = document.location.href;
  if (href2.includes("learner/secondary/user-assignment") && !href2.includes("launchpad")) {
    helper237(arg1);
  } else {
    if (href2.includes("learner/secondary/userassignment") || href2.includes("launchpad")) {
      helper238(arg1);
    } else {
      if (href2.includes("courseware-delivery/ua")) {
        helper242(arg1);
      } else {
        if (href2.includes("assessments-delivery/ua")) {
          await helper243(arg1);
        }
      }
    }
  }
  const element2 = document.querySelector(state176);
  if (element2?.innerText?.includes("Session Expired")) {
    const element3 = document.querySelector(state177);
    helper236(arg1, element3);
    return;
  }
}
/* Qge0asV */
function helper237(arg1) {
  const filtered = Array.from(document.querySelectorAll(state202)).filter((item) => {
    return item.innerText.includes("Show");
  });
  if (filtered.length > 0) {
    filtered.forEach((item) => {
      return item.click();
    });
    return;
  }
  const items = Array.from(document.querySelectorAll(state203)),
    items2 = ["locked", "completed", "submitted", "pending score", "unit practice"],
    handler = (arg12) => {
      return (
        Array.from(arg12.querySelectorAll("svg title")).some((item) => {
          return item.textContent?.trim() === "DigitalDropbox";
        }) ||
        Array.from(arg12.querySelectorAll("use")).some((item) => {
          return (item.getAttribute("xlink:href") || item.getAttribute("href") || "").includes(
            "activity-type-dropbox",
          );
        })
      );
    },
    value2 = helper137(arg1, "autoAdvanceSkipGraded"),
    value3 = helper137(arg1, "autoAnswerRetryNotMastered"),
    filtered2 = items.filter((item) => {
      if (item.classList.contains("blocked-by-progression")) {
        return false;
      }
      const lowercase = item.innerText.toLowerCase(),
        value5 = lowercase.includes("not mastered");
      if (
        !(value5 && value3) &&
        items2.some((item2) => {
          return lowercase.includes(item2);
        })
      ) {
        return false;
      }
      if (handler(item)) {
        return false;
      }
      if (
        value2 &&
        (lowercase.includes("graded") ||
          lowercase.includes("project") ||
          lowercase.includes("unit activity"))
      ) {
        return false;
      }
      return true;
    });
  if (filtered2.length === 0) {
    helper138(arg1, "autoAdvanceFeature", true);
    showModal("Auto Advance", "All activities are completed! Auto Advance has been disabled.");
    return;
  }
  const value4 = filtered2[0];
  helper236(arg1, value4);
}
/* OOr6FD */
function helper238(arg1) {
  const lrnAccessibleConfirmationElement = document.querySelector("lrn-accessible-confirmation");
  if (lrnAccessibleConfirmationElement && helper140(lrnAccessibleConfirmationElement)) {
    const value6 =
      lrnAccessibleConfirmationElement.querySelector(".modal-body")?.textContent?.toLowerCase() ?? "";
    if (value6.includes("please confirm")) {
      const primaryButtonElement = lrnAccessibleConfirmationElement.querySelector(".primary-button");
      if (primaryButtonElement) {
        helper236(arg1, primaryButtonElement);
        return;
      }
    }
  }
  document
    .querySelectorAll('a[lrn-button][target="_blank"]:not([data-nexus-intercepted])')
    .forEach((item) => {
      item.setAttribute("data-nexus-intercepted", "1");
      item.addEventListener(
        "click",
        (event) => {
          return event.preventDefault();
        },
        true,
      );
    });
  const activityHeaderElement = document.querySelector(".activity-header"),
    value2 =
      !!activityHeaderElement?.querySelector('[id*="activity-type-dropbox"]') ||
      Array.from(activityHeaderElement?.querySelectorAll("use") ?? []).some((item) => {
        return (item.getAttribute("xlink:href") || item.getAttribute("href") || "").includes(
          "activity-type-dropbox",
        );
      });
  if (value2) {
    const parts = document.location.href.split("/"),
      value6 = parts[6];
    if (!helper220()) {
      helper221(true);
      document.location.href = "/learner/secondary/user-assignment/" + value6;
    }
    return;
  }
  const element2 = document.querySelector(state172),
    value3 = helper220();
  if (helper140(element2)) {
    if (element2.innerText.includes("This activity has been marked complete.")) {
      const parts = document.location.href.split("/"),
        value6 = parts[6];
      if (value3) {
        return;
      }
      helper221(true);
      document.location.href = "/learner/secondary/user-assignment/" + value6;
      return;
    }
  }
  const value4 = helper137(arg1, "autoAdvanceSkipGraded"),
    value5 = helper137(arg1, "autoAnswerRetryNotMastered"),
    filtered = Array.from(document.querySelectorAll(state204)).filter((item) => {
      const lowercase = item.innerText.toLowerCase(),
        value6 = lowercase.includes("not mastered");
      if (
        !(value6 && value5) &&
        (lowercase.includes("completed") ||
          lowercase.includes("submitted") ||
          lowercase.includes("pending score") ||
          lowercase.includes("unit practice"))
      ) {
        return false;
      }
      if (
        value4 &&
        (lowercase.includes("graded") ||
          lowercase.includes("project") ||
          lowercase.includes("unit activity"))
      ) {
        return false;
      }
      return true;
    });
  if (filtered.length > 0) {
    for (let index = 0; index < filtered.length; index++) {
      const XZFunpk = filtered[index],
        Wdsgjo = XZFunpk.querySelector(state205);
      if (Wdsgjo) {
        helper236(arg1, Wdsgjo);
        return;
      }
      const lowercase = XZFunpk.innerText.toLowerCase(),
        BEEIODC = lowercase.includes("locked"),
        value6 = lowercase.includes("not mastered"),
        value7 = lowercase.includes("in progress");
      if (value5 && BEEIODC && (value6 || value7)) {
        let value8 = XZFunpk.previousElementSibling;
        while (value8) {
          const value9 = value8.innerText?.toLowerCase() ?? "",
            element4 = value8.querySelector(state205);
          if (element4 && value9.includes("tutorial")) {
            helper236(arg1, element4);
            return;
          }
          value8 = value8.previousElementSibling;
        }
      }
      continue;
    }
    const element3 = document.querySelector(state206);
    if (element3) {
      helper219(arg1, element3);
      return;
    }
    return;
  } else {
    const parts = document.location.href.split("/"),
      value6 = parts[6];
    if (value3) {
      return;
    }
    helper221(true);
    document.location.href = "/learner/secondary/user-assignment/" + value6;
    return;
  }
}
let state239 = null,
  state240 = null,
  state241 = null;
/* LQbp6zh */
function helper242(arg1) {
  const buttonUploadNewFileActionElement = document.querySelector("button.upload-new-file-action");
  if (buttonUploadNewFileActionElement && helper140(buttonUploadNewFileActionElement)) {
    helper138(arg1, "autoAdvanceFeature", true);
    showModal(
      "Manual Assignment Detected",
      "A file upload assignment was detected. Auto Advance has been disabled.",
    );
    return;
  }
  const value2 = parseInt(document.querySelector(".tutorial-nav-progress-total")?.innerText ?? "0", 10),
    value3 = value2 > 0 || helper234(document.location.href),
    element2 = document.querySelector(state207);
  if (value3) {
    if (state239) {
      state239();
      state239 = null;
    }
  } else {
    if (element2 && !element2.classList.contains("disabled")) {
      if (!state239) {
        state239 = workerInterval(() => {
          const element4 = document.querySelector(state207);
          if (!element4 || element4.classList.contains("disabled")) {
            state239?.();
            state239 = null;
            return;
          }
          element4.click();
        }, 100);
      }
      return;
    }
  }
  const element3 = document.querySelector(state208);
  if (element3 && helper140(element3)) {
    if (!helper137(arg1, "autoSubmitFeature")) {
      return;
    }
    const href2 = document.location.href;
    if (helper234(href2)) {
      scheduleSubmit(
        arg1,
        "tutorial",
        () => {
          return element3.click();
        },
        element3,
        true,
      );
      return;
    }
    if (state240 !== href2) {
      state240 = href2;
      state241 = Date.now();
    }
    if (Date.now() - (state241 ?? 0) < 3000) {
      return;
    }
    scheduleSubmit(
      arg1,
      "assignment",
      () => {
        return element3.click();
      },
      element3,
      true,
    );
    return;
  }
}
/* DEXasT → vbVSWV */
async function helper243(arg1) {
  const element2 = document.querySelector(state192);
  if (element2 && helper140(element2)) {
    helper236(arg1, element2);
    return;
  }
  const element3 = document.querySelector(state193);
  if (element3 && helper140(element3)) {
    helper236(arg1, element3);
    return;
  }
  const element4 = document.querySelector(state185);
  if (element4 && helper140(element4)) {
    helper236(arg1, element4);
    return;
  }
  const element5 = document.querySelector(state186);
  if (element5 && helper140(element5)) {
    helper236(arg1, element5);
    return;
  }
  const element6 = document.querySelector(state187);
  if (element6 && helper140(element6)) {
    helper236(arg1, element6);
    return;
  }
  const element7 = document.querySelector(state188);
  if (element7 && helper140(element7)) {
    helper236(arg1, element7);
    return;
  }
  const element8 = document.querySelector(state190);
  if (element8 && helper140(element8)) {
    const element11 = document.querySelector(state191);
    if (element11 && helper140(element11)) {
      helper236(arg1, element11);
      return;
    }
  }
  const elements = document.querySelectorAll(state195);
  if (elements.length > 0) {
    const value2 = Array.from(elements).find((item) => {
      return helper140(item);
    });
    if (value2) {
      helper219(arg1, value2);
    }
  }
  const elements2 = document.querySelectorAll(state196);
  if (elements2.length > 0) {
    const value2 = Array.from(elements2).find((item) => {
      return helper140(item);
    });
    if (value2) {
      helper236(arg1, value2);
      return;
    }
  }
  const element9 = document.querySelector(state197);
  if (element9 && helper140(element9)) {
    const element11 = document.querySelector(state198);
    if (element11 && helper140(element11)) {
      element11.click();
      await pollCondition(() => {
        const element13 = document.querySelector(state199);
        return element13 && helper140(element13);
      });
      const element12 = document.querySelector(state199);
      if (element12 && helper140(element12)) {
        helper236(arg1, element12);
        return;
      }
    }
  }
  const element10 = document.querySelector(state200);
  if (element10 && helper140(element10)) {
    element10.click();
    const element11 = document.querySelector(state201);
    if (element11 && helper140(element11)) {
      helper236(arg1, element11);
      return;
    }
  }
}
/* ABtH2D → MVjsIP */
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
/* gGK5TEJ */
function helper244() {
  const value2 =
    typeof globalThis.unsafeWindow !== "undefined" && globalThis.unsafeWindow
      ? globalThis.unsafeWindow
      : window;
  try {
    const value3 = value2?.require?.("launch-model")?.ContentUser;
    if (typeof value3 === "string" && value3.trim()) {
      return value3.trim();
    }
  } catch {}
  return undefined;
}
let state245 = null;
/* fKwpOHo */
function helper246() {
  return Array.from(document.querySelectorAll(".post-display-parent .response-text"))
    .map((item) => {
      return item.innerText.trim();
    })
    .filter((item) => {
      return item.length > 0;
    });
}
/* QnFU3ji → BNRBAWI */
async function writeDiscussion(arg1) {
  const element2 = document.querySelector(state174);
  if (!element2 || !element2.innerText.toLowerCase().includes("discussion")) {
    return;
  }
  if (state245 === window.location.href) {
    return;
  }
  if (SharedState.getInstance().get("isAutoWriting")) {
    return;
  }
  const items = Array.from(document.querySelectorAll(state179));
  if (
    items.some((item) => {
      return helper140(item);
    })
  ) {
    helper247();
    return;
  }
  const element3 = document.querySelector(state215);
  if (element3 && helper140(element3)) {
    state245 = window.location.href;
    if (
      helper137(arg1, "autoSubmitFeature") &&
      !SharedState.getInstance().get("isSubmitIntervalRunning")
    ) {
      helper250(arg1, element3);
    }
    return;
  }
  const element4 = document.querySelector(state210),
    element5 = document.querySelector(state211);
  if (!element4 || !element5) {
    return;
  }
  SharedState.getInstance().set("isAutoWriting", true);
  try {
    element5.click();
    await waitForCondition(() => {
      const element6 = document.querySelector(state212);
      return element6 && helper140(element6);
    });
    showToast("\u2B50 Generating text for you...", -1);
    const value2 = helper246().slice(0, 12),
      value3 = value2.length
        ? `Existing student responses on this discussion (these are your classmates' posts — match their length, register, and style; if they all wrote a single word like "Completed" then you write a single word too, if they wrote paragraphs then write a paragraph; do not reference or address them):
` +
          value2
            .map((item, index) => {
              return "" + (index + 1) + ". " + item;
            })
            .join("\n")
        : undefined,
      value4 = helper244(),
      value5 = value4
        ? 'You are writing this discussion response as the student named "' +
          value4 +
          "\". Only sign off with this name if the classmates' posts do; otherwise do not write the name out."
        : undefined,
      value6 =
        "Write the way a real, average high school student would actually type a quick discussion post just to get the grade \u2014 casual and kind of low-effort. Use simple everyday words and a plain, conversational tone. Keep the sentences short or a little run-on, don't make it balanced or essay-like, and never use a tidy list of advice or neat point-by-point structure. Avoid fancy vocabulary, semicolons, and em dashes. It's fine to be a bit vague, slightly repetitive, and to have small grammar or spelling slip-ups so it looks believably human.",
      value7 = [value5, value6, value3].filter(Boolean).join("\n\n") || undefined,
      value8 = await requestJson(arg1, "/api/write", {
        question: element4.innerText,
        context: value7,
        method: arg1.GM_getValue("autoDiscussionAiMethod", "aionly"),
      }).catch((arg12) => {
        helper156();
        const value10 = arg12?.responseHeaders?.["X-Error-ID"];
        showModal(
          "Internal Server Error",
          formatRequestError(arg12),
        );
      });
    if (!value8) return;
    if (!value8.text) {
      helper156();
      showModal("Error", "Failed to generate response.");
      return;
    }
    const value9 = globalThis.tinymce.activeEditor;
    if (!value9) {
      helper156();
      showModal("Error", "Failed to access text editor.");
      return;
    }
    helper156();
    value9.setContent(editorHtmlFromText(value8.text));
    state245 = window.location.href;
    value9.fire("input");
    value9.fire("change");
    if (helper137(arg1, "autoSubmitFeature")) {
      const element6 = document.querySelector(state213);
      if (element6) {
        scheduleSubmit(
          arg1,
          "discussion",
          async () => {
            try {
              element6.click();
              await helper248();
              await helper249(arg1);
            } catch (err) {
              helper156();
              showToast("\u26A0\uFE0F Auto-submit stalled \u2014 finish the discussion manually.", 5000);
              console.error("[autoDiscussion] auto-submit failed:", err);
            }
          },
          element6,
          true,
        );
      }
    }
  } finally {
    SharedState.getInstance().set("isAutoWriting", false);
  }
}
/* Uu5fUh */
function helper247() {
  const element2 = document.querySelector(state214);
  if (element2) {
    element2.click();
  }
}
/* aRKIF_ → JMwz_O */
async function helper248() {
  await pollCondition(
    () => {
      const element2 = document.querySelector(state215);
      return !!element2 && helper140(element2);
    },
    {
      interval: 100,
      timeout: 20000,
    },
  );
}
/* vCnCXR → iDC42C */
async function helper249(arg1) {
  const element2 = document.querySelector(state215);
  if (element2) {
    element2.click();
  }
  await pollCondition(
    () => {
      const element3 = document.querySelector(state178);
      return !!element3 && helper140(element3);
    },
    {
      interval: 100,
      timeout: 20000,
    },
  );
  helper247();
}
/* Y62nuxO */
function helper250(arg1, arg2) {
  scheduleSubmit(
    arg1,
    "discussion",
    async () => {
      try {
        await helper249(arg1);
      } catch (err) {
        helper156();
        showToast("\u26A0\uFE0F Auto-submit stalled \u2014 finish the discussion manually.", 5000);
        console.error("[autoDiscussion] submit-for-scoring failed:", err);
      }
    },
    arg2,
    true,
  );
}
const state251 = [
  "#lrn-user-name",
  ".learnerName",
  ".user-names",
  ".assignment-title-text",
  ".section-name-text",
  "#lrn-section-name",
  "#course-name",
].join(", ");
/* QqEIy8 */
function handlePrivacy(arg1) {
  const value2 = helper137(arg1, "censorPrivateInfoFeature");
  if (value2) {
    document.title = "Edmentum";
  }
  document.querySelectorAll(state251).forEach((item) => {
    item.style.filter = value2 ? "blur(8px)" : "";
  });
}
const state252 = 10000,
  whitePageReloadUrlSetting = "whitePageReloadUrl",
  whitePageReloadAtSetting = "whitePageReloadAt";
let state253 = null,
  state254 = null;
/* gt1Vev */
function helper255() {
  return (
    !!document.querySelector(state174) ||
    !!document.querySelector(state209) ||
    !!document.querySelector(state207) ||
    !!document.querySelector(state208)
  );
}
/* e5WlcPg */
function helper256(arg1) {
  if (!document.location.href.includes("courseware-delivery/ua")) {
    state253 = null;
    state254 = null;
    return;
  }
  const href2 = document.location.href;
  if (helper255()) {
    if (arg1.GM_getValue(whitePageReloadUrlSetting, "") === href2) {
      arg1.GM_setValue(whitePageReloadUrlSetting, "");
      arg1.GM_setValue(whitePageReloadAtSetting, 0);
    }
    state253 = null;
    state254 = null;
    return;
  }
  if (state253 === null || state254 !== href2) {
    state253 = Date.now();
    state254 = href2;
    return;
  }
  if (Date.now() - state253 < state252) {
    return;
  }
  const value2 = arg1.GM_getValue(whitePageReloadUrlSetting, "");
  if (value2 === href2) {
    return;
  }
  arg1.GM_setValue(whitePageReloadUrlSetting, href2);
  arg1.GM_setValue(whitePageReloadAtSetting, Date.now());
  window.location.reload();
}
/* ZDF4hW → nexusOnTop */
async function nexusOnTop(
  request,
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
  if (!request) {
    throw new Error("Guard missing.");
  }
  setApiBase(baseUrl);
  helper171();
  const value2 = "http://127.0.0.1:4181/admin";
  let value3;
  try {
    value3 = await loginWithCache(
      {
        platform: "edmentum",
        noModule: true,
        isEdgenuityNova: false,
        isEdmentumSlide: false,
      },
      request,
      getValue2,
      setValue2,
      registerMenu,
    );
  } catch (e) {
    const value4 = e instanceof Error ? e.message : String(e);
    console.error("" + config.BRAND_NAME + ": Authentication failed", e);
    const value5 = new RegExp("no active .* (subscription|key)|invalid key|expired", "i").test(value4);
    if (value5) {
      const value6 = confirm(
        "" +
          config.BRAND_NAME +
          " for Edmentum: No active key for this account.\n\n" +
          "Click OK to open the pricing page and buy one.\n" +
          "Click Cancel to dismiss.",
      );
      if (value6) {
        window.open(value2, "_blank");
      }
    } else {
      alert(
        "" +
          config.BRAND_NAME +
          ": Authentication failed.\n" +
          value4 +
          "\n\n" +
          "Please ensure you are logged in to Edmentum and try again.",
      );
    }
    throw e;
  }
  try {
    const value4 = helper149("edmentum", {
        getValue: getValue2,
        setValue: setValue2,
        listValues: listValues2,
        addValueChangeListener: onValueChange,
      }),
      context2 = {
        GM_xmlhttpRequest: request,
        GM_getValue: value4.GM_getValue,
        GM_setValue: value4.GM_setValue,
        GM_addStyle: addStyle,
        GM_addValueChangeListener: value4.GM_addValueChangeListener,
        GM_listValues: value4.GM_listValues,
        GM_registerMenuCommand: registerMenu,
        GM_info: scriptInfo,
        GM_cookie: cookieApi,
        baseURL: baseUrl,
        customBackend: request.customBackend,
      };
    SharedState.getInstance().set(
      "inactivityTimeout",
      setTimeout(() => {
        if (helper137(context2, "preventLogoutFeature")) {
          return window.location.reload();
        }
      }, 120000),
    );
    const observer = new MutationObserver(() => {
      helper216(context2);
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
    });
    const value5 = context2.GM_getValue("firstRun", true);
    if (value5) {
      helper162(context2, "edmentum", "balanced");
    }
    Object.entries(defaultSettings).forEach(([arg1, arg2]) => {
      if (context2.GM_getValue(arg1) === undefined) {
        context2.GM_setValue(arg1, arg2);
      }
    });
    loadIcons();
    await loadTheme(context2);
    await mountMenu(context2, value3, "edmentum");
    helper154();
    helper157();
    if (value5) {
      context2.GM_setValue("firstRun", false);
      const overlayElement = document.getElementById("nexus-overlay"),
        nexusmenuElement = document.getElementById("nexusmenu");
      overlayElement.style.display = "block";
      nexusmenuElement.style.display = "flex";
      nexusmenuElement.style.opacity = "0";
      void overlayElement.offsetWidth;
      overlayElement.style.opacity = "1";
      setTimeout(() => {
        overlayElement.style.opacity = "0";
        nexusmenuElement.style.opacity = "1";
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
    helper232(context2);
    helper169(context2);
    const items = [
      {
        id: "autoAdvanceFeature",
        fn: () => {
          return launchAssignment(context2);
        },
      },
      {
        id: "autoTutorialFeature",
        fn: () => {
          return helper235(context2);
        },
      },
      {
        id: "autoDiscussionFeature",
        fn: () => {
          return writeDiscussion(context2);
        },
      },
      {
        id: "preventLogoutFeature",
        fn: () => {
          return helper218(context2);
        },
      },
      {
        id: "censorPrivateInfoFeature",
        fn: () => {
          return handlePrivacy(context2);
        },
        alwaysRun: true,
      },
      {
        id: "whitePageGuard",
        fn: () => {
          return helper256(context2);
        },
        alwaysRun: true,
      },
    ];
    workerInterval(() => {
      items.forEach((item) => {
        if (item.alwaysRun || helper137(context2, item.id)) {
          item.fn();
        }
      });
    }, 1000);
  } catch (e) {
    if (e instanceof globalThis.DOMException && e.name === "SecurityError") {
    } else {
      console.error("" + config.BRAND_NAME + ": Catch-all error", e);
    }
  }
}
export { nexusOnTop };
