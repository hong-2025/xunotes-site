const XuNotesTravel = (() => {
  const guides = [
    {
      id: "kumano",
      title: "熊野古道5天4晚自由行攻略——正式执行版 V1.0",
      href: "./kumano/index.html",
    },
  ];

  function all() {
    return XuNotes.getLanguage() === "zh" ? guides : [];
  }

  return { all };
})();
