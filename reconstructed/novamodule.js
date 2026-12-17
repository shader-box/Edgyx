import {applyLearnosityAnswer} from "./learnosity-apply.js";
import {findLearnosityContainer} from "./answer-controls.js";
/**
 * Static review of the downloaded novamodule.js.
 * Reconstructed names are inferred. See README.md for exclusions and verification.
 * Review only. No live session adapters or embedded service key.
 */
/* cXmDTF */
function apiBase() {
  return config._bakedBaseUrl;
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
};
/* fXmqGm2 → sjRsjRf */
async function typeText(text, field, delayMs = 50) {
  if (!field) {
    return;
  }
  field.focus();
  for (const item of text) {
    const keyEvent = new KeyboardEvent("keydown", {
      key: item,
      code: "Key" + item.toUpperCase(),
      keyCode: item.charCodeAt(0),
      which: item.charCodeAt(0),
      bubbles: true,
    });
    field.dispatchEvent(keyEvent);
    document.execCommand("insertText", false, item);
    await new Promise((resolve) => {
      return setTimeout(resolve, delayMs);
    });
  }
  field.dispatchEvent(
    new Event("input", {
      bubbles: true,
    }),
  );
}
/* Am1VGiJ */
function setInputValue(arg1, arg2) {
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
/* zzPkbrJ */
function randomText(arg1) {
  const value2 =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=`~[]{};:\"',<.>/?";
  let value3 = "";
  const value4 = arg1 * 1024;
  for (let index = 0; index < value4; index++) {
    const value5 = Math.floor(Math.random() * value2.length);
    value3 += value2[value5];
  }
  return value3;
}
/* jPTL0nS */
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
/* lEFrx97 → bnH2fF */
async function waitForElement(selector, timeout = 5000, parent2 = document) {
  const timeoutMs = typeof timeout === "number" && timeout > 0 ? timeout : 5000;
  return new Promise((resolve, reject) => {
    const element = parent2.querySelector(selector);
    if (element) {
      return resolve(element);
    }
    const value2 = Date.now() + timeoutMs,
      value3 = workerInterval(() => {
        const element2 = parent2.querySelector(selector);
        if (element2) {
          value3();
          resolve(element2);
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
/* qf5_Z9N → tEI0Wb_ */
async function waitForElements(selector, timeout = 8000, parent2 = document) {
  const items2 = Array.from(parent2.querySelectorAll(selector));
  if (items2.length) {
    return items2;
  }
  const value2 = typeof timeout === "number" && timeout > 0 ? timeout : 8000;
  return new Promise((resolve) => {
    const observer = new MutationObserver(() => {
        const items3 = Array.from(parent2.querySelectorAll(selector));
        if (items3.length) {
          observer.disconnect();
          resolve(items3);
        }
      }),
      value3 = parent2 instanceof globalThis.Document ? parent2.body : parent2;
    observer.observe(value3, {
      childList: true,
      subtree: true,
    });
    setTimeout(() => {
      observer.disconnect();
      resolve(null);
    }, value2);
  });
}
/* XGMMtwB → ICGMYn */
async function clickWithRetry(element, maxAttempts = 3) {
  return new Promise((resolve, reject) => {
    const handler = (arg1) => {
      if (arg1 > maxAttempts) {
        return reject(new Error("Failed to click element after multiple attempts"));
      }
      element.click();
      const value2 = new Event("change", {
        bubbles: true,
        cancelable: true,
      });
      element.dispatchEvent(value2);
      if (element.checked || element.value) {
        resolve();
      } else {
        setTimeout(() => {
          return handler(arg1 + 1);
        }, 100);
      }
    };
    handler(1);
  });
}
/* n_xSxrm → wBzvdV */
async function wait(milliseconds) {
  return new Promise((resolve) => {
    return setTimeout(resolve, milliseconds);
  });
}
/* CWVl3X → nexusOnTop */
async function nexusOnTop(
  request,
  getValue,
  setValue,
  addStyle,
  onValueChange,
  listValues,
  registerMenu,
  baseUrl,
) {
  console.log("" + config.BRAND_NAME + ": Nova handler loaded.");
  const value2 = new URLSearchParams(window.location.search).get("launch_request_uuid"),
    value3 = window.top || window.parent.parent,
    value4 = setInterval(() => {
      value3.postMessage(
        {
          type: "nexusNovaInit",
          launchId: value2,
        },
        "*",
      );
    }, 500);
  window.addEventListener("message", (event) => {
    if (event.data.type === "nexusNovaInitAck") {
      clearInterval(value4);
    }
  });
  value3.postMessage(
    {
      type: "nexusNovaInit",
      launchId: value2,
    },
    "*",
  );
  window.addEventListener("message", async function (event) {
    if (!event.origin.includes("edgenuity.com")) {
      return;
    }
    if (event.data.type === "nexusAnswerQuestion") {
      const value5 = event.data.answers;
      let allApplied = true;
      try {
        for (const item of value5) {
          await wait(100);
          const value6 = request.customBackend ? await findLearnosityContainer(this.document,item) :
            this.document.getElementById("" + globalThis.CSS.escape(item.questionId)) ||
            this.document.querySelector(
              '[data-reference="' + globalThis.CSS.escape(item.questionId) + '"]',
            );
          if (!value6) {
            console.warn(
              "" + config.BRAND_NAME + ": Question container not found for ID: " + item.questionId,
            );
            allApplied = false;
            continue;
          }
          if (request.customBackend) {
            const applied = await applyLearnosityAnswer(value6, item);
            if (!applied.applied) allApplied = false;
            continue;
          }
          switch (item.type) {
            case "mcq":
              if (!item.answerValues) {
                break;
              }
              const items2 = Array.from(value6.querySelectorAll("input"));
              for (const item2 of items2) {
                item2.checked = false;
              }
              for (const item2 of item.answerValues) {
                const element2 = await waitForElement('input[value="' + item2 + '"]', undefined, value6);
                try {
                  await clickWithRetry(element2);
                } catch (error2) {
                  console.warn("" + config.BRAND_NAME + ": Error clicking input:", error2);
                }
              }
              break;
            case "clozedropdown":
              for (let index = 0; index < item.answerValues.length; index++) {
                const value9 = item.answerValues[index],
                  element2 = value6.querySelector('select[data-inputid="' + index + '"]');
                if (element2) {
                  element2.value = value9;
                  const value10 = new Event("change", {
                    bubbles: true,
                    cancelable: true,
                  });
                  element2.dispatchEvent(value10);
                }
              }
              break;
            case "association":
              const value7 = await waitForElements(".lrn_btn_drag", 5000, value6);
              if (!value7) {
                break;
              }
              for (let index = 0; index < item.answerValues.length; index++) {
                let value9 = item.answerValues[index];
                if (value9.answer) {
                  value9 = value9.answer;
                }
                const value10 = value7.find((item2) => {
                    return item2.innerText.trim().includes(value9.trim());
                  }),
                  element2 = value6.querySelector('.lrn_dropzone[data-inputid="' + index + '"]');
                if (value10 && element2) {
                  value10.click();
                  element2.click();
                }
              }
              break;
            case "classification":
              const value8 = await waitForElements(".lrn_btn_drag", null, value6);
              for (let index = 0; index < item.answerValues.length; index++) {
                const value9 = item.answerValues[index];
                for (const item2 of value9) {
                  let value10;
                  if (typeof item2 === "number") {
                    value10 = value8.find((item3) => {
                      return parseInt(item3.getAttribute("data-response-index")) === item2;
                    });
                  } else {
                    value10 = value8.find((item3) => {
                      return item2 === item3.innerText;
                    });
                  }
                  const value11 = value6
                    .querySelector('.lrn_response_container[data-inputid="' + index + '"]')
                    ?.querySelector(".lrn_dropzone");
                  if (value10 && value11) {
                    value10.click();
                    value11.click();
                  }
                }
              }
              break;
            case "longtextV2":
              const lrnTexteditorEditableElement = value6.querySelector(".lrn_texteditor_editable");
              if (lrnTexteditorEditableElement) {
                lrnTexteditorEditableElement.innerHTML = "";
                const pElement = document.createElement("p");
                pElement.textContent = item.answerValues[0];
                lrnTexteditorEditableElement.appendChild(pElement);
                lrnTexteditorEditableElement.focus();
                const keyEvent = new KeyboardEvent("keydown", {
                  key: " ",
                  code: "Space",
                  keyCode: 32,
                  which: 32,
                  bubbles: true,
                });
                lrnTexteditorEditableElement.dispatchEvent(keyEvent);
                lrnTexteditorEditableElement.dispatchEvent(
                  new Event("input", {
                    bubbles: true,
                  }),
                );
              }
              break;
            case "clozeformula":
              const textareaElement = value6.querySelector("textarea");
              if (textareaElement) {
                if (item.answerValues.length > 1) {
                  const items3 = Array.from(value6.querySelectorAll("textarea"));
                  for (let index = 0; index < items3.length; index++) {
                    await typeText(String(item.answerValues[index]), items3[index]);
                  }
                } else {
                  await typeText(String(item.answerValues[0]), textareaElement);
                }
              }
              break;
            case "clozetext":
              const element = value6.querySelector("input[type='text']");
              if (element) {
                setInputValue(element, String(item.answerValues[0]));
              }
              break;
            default:
              console.warn("" + config.BRAND_NAME + ": Unsupported question type: " + item.type);
              event.source.postMessage(
                {
                  type: "showModal",
                  title: "Internal Server Error",
                  content:
                    'Question type of "' +
                    item.type +
                    '" not supported yet. Please submit a bug report.',
                },
                "*",
              );
              break;
          }
        }
      } catch (error2) {
        allApplied = false;
        console.error("" + config.BRAND_NAME + ": Error filling Nova answers:", error2);
      }
      (window.top || window.parent.parent).postMessage(
        {
          type: "nexusAnswerQuestionCallback",
        },
        "*",
      );
    } else {
      if (event.data.type === "nexusSubmitQuestions") {
        const btnBtnSuccessElement = document.querySelector(".btn.btn-success");
        if (btnBtnSuccessElement) {
          btnBtnSuccessElement.click();
        }
        await wait(250);
        const novaValidationModalElement = document.querySelector("nova-validation-modal");
        if (novaValidationModalElement && novaValidationModalElement.children.length > 0) {
          const glSubmitButtonElement = novaValidationModalElement.querySelector(".gl-submit-button");
          glSubmitButtonElement?.click();
        }
      } else {
        if (event.data.type === "nexusUpdateSubmitInterval") {
          const btnBtnSuccessElement = document.querySelector(".btn.btn-success");
          if (btnBtnSuccessElement) {
            btnBtnSuccessElement.textContent = event.data.interval;
          }
        } else {
          if (event.data.type === "nexusAutoProject") {
            const lrnFileuploadFileInputElement = document.querySelector(".lrn-fileupload-file-input");
            if (!lrnFileuploadFileInputElement) {
              console.warn("" + config.BRAND_NAME + ": File upload input not found for auto project");
              return;
            }
            if (lrnFileuploadFileInputElement.files && lrnFileuploadFileInputElement.files.length > 0) {
              document.querySelector(".btn.btn-success")?.click();
              return;
            }
            const value5 = new globalThis.File([randomText(10.3)], "Project.pdf", {
                type: "application/pdf",
              }),
              value6 = new globalThis.DataTransfer();
            value6.items.add(value5);
            lrnFileuploadFileInputElement.files = value6.files;
            lrnFileuploadFileInputElement.dispatchEvent(
              new Event("change", {
                bubbles: true,
              }),
            );
            await wait(2000);
            document.querySelector(".btn.btn-success")?.click();
          }
        }
      }
    }
  });
}
export { nexusOnTop };
