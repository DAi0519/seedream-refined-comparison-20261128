/**
 * [INPUT]: 依赖 50 组同图同光影的目测对比和关键细节的原尺寸复查
 * [OUTPUT]: 提供光影、材质、结构保留三项结论，以及对应样本的跳转
 * [POS]: 独立对比页的观察数据，与 comparison-data.js 共用样本和光影标识
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */
window.COMPARISON_REVIEW = {
  intro: "逐组看完 50 对结果，并放大复查关键细节。两款模型使用相同原图、光影模板和 v6 提示词，均选 2K、跟随原图比例。页面标注实际成图尺寸。",
  sections: [
    {
      title: "光影",
      summary: "5.5 的冷调日光更常做成柔和漫射。卧室柜门上的硬光斑消失，窗边到床尾的亮度过渡更连贯。厨房的斜阳也有进步，窗格影从岛台正面延续到木地板。\n\n5.0 Pro 的青橙色更鲜明，卧室和餐客厅的室内暗处也带青蓝。餐客厅4的暖灯静夜里，5.5 把沙发和靠枕压得太暗，5.0 Pro 保住了坐区层次。客厅6的斜阳长影也以 5.0 Pro 更明显。",
      examples: [
        { sampleId: "07", templateId: "cool", label: "07 卧室 · 冷调日光 · 看柜门和床尾的光斑" },
        { sampleId: "03", templateId: "long", label: "03 厨房 · 斜阳长影 · 看岛台和地板的投影" },
        { sampleId: "07", templateId: "teal", label: "07 卧室 · 青橙 · 看床和书桌的冷暖分区" },
        { sampleId: "02", templateId: "night", label: "02 餐客厅4 · 暖灯静夜 · 看沙发和靠枕" },
        { sampleId: "05", templateId: "long", label: "05 客厅6 · 斜阳长影 · 看柱边的长影" },
      ],
    },
    {
      title: "材质",
      summary: "10 号餐客厅的日光暖灯里，5.5 保住了浅色沙发的低光泽和绗缝。5.0 Pro 的高光更像皮面。同一房间切到冷调日光，5.5 也把沙发做得发亮，茶几石纹和地砖拼缝反而在 5.0 Pro 里更容易看清。\n\n厨房的冷调日光里，5.5 的绿砖、白柜门和木台面分得更清，左侧木门的点纹玻璃却被改成了能看见室外的透明玻璃。5.0 Pro 保留了原有的玻璃纹理。01 号餐客厅的白桌面也以 5.0 Pro 更接近原色。",
      examples: [
        { sampleId: "10", templateId: "daywarm", label: "10 餐客厅 · 日光暖灯 · 看浅色沙发的光泽" },
        { sampleId: "10", templateId: "cool", label: "10 餐客厅 · 冷调日光 · 看茶几和地砖" },
        { sampleId: "03", templateId: "cool", label: "03 厨房 · 冷调日光 · 对照绿砖和门玻璃" },
        { sampleId: "01", templateId: "daywarm", label: "01 餐客厅2 · 日光暖灯 · 对照白桌面" },
      ],
    },
    {
      title: "结构保留",
      summary: "两版大多保留了机位和主要布局。走廊的冷调和斜阳里，5.5 保住尽头实门，5.0 Pro 在门旁或门前生成了玻璃开口。客厅6的斜阳里，5.5 也保留了圆柱遮住餐椅的关系。\n\n局部改动两边都有。04 号客厅的日光暖灯里，5.5 把墙钟改成画框，还加了线性吊灯。办公室的暖灯静夜里，5.5 把平顶改成了梁格，5.0 Pro 则在原本封闭的侧墙加窗。",
      examples: [
        { sampleId: "08", templateId: "cool", label: "08 走廊 · 冷调日光 · 看尽头实门和倒影" },
        { sampleId: "05", templateId: "long", label: "05 客厅6 · 斜阳长影 · 看圆柱后的餐椅" },
        { sampleId: "04", templateId: "daywarm", label: "04 客厅_过暗 · 日光暖灯 · 看墙钟和吊灯" },
        { sampleId: "09", templateId: "night", label: "09 办公室 · 暖灯静夜 · 看吊顶和两侧墙" },
      ],
    },
  ],
};
