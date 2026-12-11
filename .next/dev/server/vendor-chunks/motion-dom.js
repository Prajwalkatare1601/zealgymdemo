"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
exports.id = "vendor-chunks/motion-dom";
exports.ids = ["vendor-chunks/motion-dom"];
exports.modules = {

/***/ "(ssr)/./node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs":
/*!********************************************************************************!*\
  !*** ./node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs ***!
  \********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   resolveTransition: () => (/* binding */ resolveTransition)\n/* harmony export */ });\n/**\n * If `transition` has `inherit: true`, shallow-merge it with\n * `parentTransition` (child keys win) and strip the `inherit` key.\n * Otherwise return `transition` unchanged.\n */\nfunction resolveTransition(transition, parentTransition) {\n    if (transition?.inherit && parentTransition) {\n        const { inherit: _, ...rest } = transition;\n        return { ...parentTransition, ...rest };\n    }\n    return transition;\n}\n\n\n//# sourceMappingURL=resolve-transition.mjs.map\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHNzcikvLi9ub2RlX21vZHVsZXMvbW90aW9uLWRvbS9kaXN0L2VzL2FuaW1hdGlvbi91dGlscy9yZXNvbHZlLXRyYW5zaXRpb24ubWpzIiwibWFwcGluZ3MiOiI7Ozs7QUFBQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQixzQkFBc0I7QUFDdEMsaUJBQWlCO0FBQ2pCO0FBQ0E7QUFDQTs7QUFFNkI7QUFDN0IiLCJzb3VyY2VzIjpbIi9Vc2Vycy9wcmFqd2FsZ2svRGVza3RvcC9HdWhhIEd5bS9ub2RlX21vZHVsZXMvbW90aW9uLWRvbS9kaXN0L2VzL2FuaW1hdGlvbi91dGlscy9yZXNvbHZlLXRyYW5zaXRpb24ubWpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qKlxuICogSWYgYHRyYW5zaXRpb25gIGhhcyBgaW5oZXJpdDogdHJ1ZWAsIHNoYWxsb3ctbWVyZ2UgaXQgd2l0aFxuICogYHBhcmVudFRyYW5zaXRpb25gIChjaGlsZCBrZXlzIHdpbikgYW5kIHN0cmlwIHRoZSBgaW5oZXJpdGAga2V5LlxuICogT3RoZXJ3aXNlIHJldHVybiBgdHJhbnNpdGlvbmAgdW5jaGFuZ2VkLlxuICovXG5mdW5jdGlvbiByZXNvbHZlVHJhbnNpdGlvbih0cmFuc2l0aW9uLCBwYXJlbnRUcmFuc2l0aW9uKSB7XG4gICAgaWYgKHRyYW5zaXRpb24/LmluaGVyaXQgJiYgcGFyZW50VHJhbnNpdGlvbikge1xuICAgICAgICBjb25zdCB7IGluaGVyaXQ6IF8sIC4uLnJlc3QgfSA9IHRyYW5zaXRpb247XG4gICAgICAgIHJldHVybiB7IC4uLnBhcmVudFRyYW5zaXRpb24sIC4uLnJlc3QgfTtcbiAgICB9XG4gICAgcmV0dXJuIHRyYW5zaXRpb247XG59XG5cbmV4cG9ydCB7IHJlc29sdmVUcmFuc2l0aW9uIH07XG4vLyMgc291cmNlTWFwcGluZ1VSTD1yZXNvbHZlLXRyYW5zaXRpb24ubWpzLm1hcFxuIl0sIm5hbWVzIjpbXSwiaWdub3JlTGlzdCI6WzBdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(ssr)/./node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs\n");

/***/ })

};
;