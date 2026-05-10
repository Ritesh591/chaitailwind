// dom.js — helpers for finding elements, splitting class names, applying styles

// find every element in the DOM that has at least one chai-* class
export function collectChaiElements(root = document) {
  return Array.from(root.querySelectorAll("[class]")).filter(el =>
    Array.from(el.classList).some(c => c.startsWith("chai-"))
  );
}

// pull out only the chai-* classes from an element
export function getChaiClasses(el) {
  return Array.from(el.classList).filter(c => c.startsWith("chai-"));
}

// "chai-bg-blue-500" → ["chai", "bg", "blue", "500"]
export function splitClass(className) {
  return className.split("-");
}

// write computed styles onto the element inline
export function applyStyles(el, styles) {
  Object.entries(styles).forEach(([prop, val]) => {
    el.style[prop] = val;
  });
}

// remove processed chai-* classes so they don't interfere with anything else
export function removeChaiClasses(el, chaiClasses) {
  chaiClasses.forEach(c => el.classList.remove(c));
  if (el.classList.length === 0) el.removeAttribute("class");
}

// watch for new nodes added to the DOM and auto-process them
export function observeDOM(processElement, root = document.body) {
  const observer = new MutationObserver(mutations => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE) continue;

        // the node itself might have chai-* classes
        if (Array.from(node.classList ?? []).some(c => c.startsWith("chai-")))
          processElement(node);

        // so might its children
        node.querySelectorAll?.("[class]").forEach(child => {
          if (Array.from(child.classList).some(c => c.startsWith("chai-")))
            processElement(child);
        });
      }
    }
  });

  observer.observe(root, { childList: true, subtree: true });
  return observer;
}
