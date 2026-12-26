/* Capas propias de StatBench360 para atras360.js: fuera de la pestaña Partido, atrás vuelve a Partido. */
window.capas360 = function () {
  var a = (typeof app !== 'undefined') ? app : null;
  return a && a.state && a.state.currentTab && a.state.currentTab !== 'setup' ? [function () { a.goHomeTab(); }] : [];
};
