var adminLanguage = "zh";
try { adminLanguage = localStorage.getItem("likesun-admin-language") === "en" ? "en" : "zh"; } catch (error) {}
var adminTranslations = [
["Studio referral","工作室入口"],
["Studio headline","工作室宣传语"],
["Studio link text","入口链接文字"],
["Studio website URL","工作室网址"],
["Weather and fire performance","耐候与防火设计"],
["Manufacturing process","生产工艺流程"],
["Technical item","技术要点"],
["Evidence note","检测依据说明"],
["Profile parameters","型材参数"],
["Technical evidence","技术参数依据"],
["Parameter scope notes","参数适用范围说明"],
["Enquiry requirements","询价所需资料"],
["Profile series","型材系列"],
["Series name","系列名称"],
["Application","应用"],
["Construction","构造"],
["Selection notes","选型说明"],
["Evidence item","参数依据"],
["Parameter name","参数名称"],
["Parameter value","参数值"],
["Scope and conditions","适用范围与条件"],
["Source reference","资料出处"],
["Contact and social accounts","联系邮箱与社交账号"],["Contact email","联系邮箱"],
["Edit the contact email and add multiple accounts on each platform. For WhatsApp use an international phone number; for LinkedIn company pages use the full HTTPS URL. Save changes to publish.","修改联系邮箱，并为各平台添加多个账号。WhatsApp 填含国家区号的电话号码；其他平台可填用户名或完整 HTTPS 主页链接，领英公司主页请填完整链接。保存后生效。"],
["Add social account","添加社交账号"],["Platform","社交平台"],["Account display name","账号显示名称（如：销售经理）"],["Phone number, username or profile URL","电话号码、用户名或主页链接"],["Remove account","删除账号"],
["Homepage shows up to four articles: pinned first, then newest by date. All articles remain available in the full list.","首页最多显示四篇，置顶优先，其余按日期从新到旧。置顶超过四篇时也按日期选择；完整列表中保留全部文章。"],
["Pin to homepage","置顶到首页"],["Unpin from homepage","取消首页置顶"],
["Homepage selection changed. Click Save changes to publish.","首页置顶设置已修改，请点击保存修改后生效。首页最多显示四篇，置顶优先，其余按日期从新到旧；超过四篇置顶时也按日期选取。"],
["Back to article list","返回文章列表"],["Search articles","搜索文章"],
["Search title, category or article content","搜索标题、分类或正文内容"],
["Articles found","找到文章"],["No matching articles. Try another keyword.","没有找到相关文章，请尝试其他关键词。"],
["Changes are kept while browsing. Click Save changes to publish.","返回列表或切换栏目会保留本次修改，点击“保存修改”后发布。"],
["Project case articles","项目案例文章"],["Related news","相关新闻"],
["Edit existing project articles or add new ones. Order here controls homepage cards. Save changes to publish.","编辑现有项目案例或新增文章，可调整首页案例顺序。点击保存修改后发布。"],
["Add and edit news articles. Order here controls homepage cards. Save changes to publish.","新增、编辑相关新闻，支持调整首页显示顺序。点击保存修改后发布。"],
["Add article","新增文章"],["New article","新文章"],["View saved article","查看已保存文章"],
["No articles yet. Add an article, then save changes to publish it.","暂无文章，新增并填写后点击保存修改即可发布。"],
["Article title","文章标题"],["Homepage card title (optional)","首页卡片标题（可选，留空使用文章标题）"],["Category","分类名称"],["Date (YYYY-MM-DD)","日期（年-月-日）"],
["Article introduction","文章导语"],["Article summary","文章摘要"],["Cover image","封面图片"],
["Body section heading","正文段落标题"],["Paragraphs (one per line)","正文内容（每行一个段落）"],["Bullet points (one per line)","要点列表（每行一项）"],["Body image","正文配图"],
["Remove body section","移除此段正文"],["Add body section","增加正文段落"],["Move up","上移"],["Move down","下移"],["Delete article","删除文章"],
["Delete this article? Click Save changes to apply.","确定删除此文章？点击保存修改后生效。"],
["Every article needs a title.","请为每篇文章填写标题后再保存。"],
["Invalid or duplicate article identifier.","文章标识无效或重复，请刷新后台后重试。"],
["Invalid article collection.","文章列表格式无效，请刷新后重试。"],["Invalid article body.","文章正文格式无效，请检查段落内容。"],
["Use a local image path or an HTTP image URL.","请上传图片、使用 assets 或 uploads 下的图片，或填写 HTTP/HTTPS 图片地址。"],
["Administrator password","管理员密码"],
["Enter your current password and a new password of at least 8 characters.","请输入当前密码，新密码长度为 不少于 8 个字符。修改后会持久保存，其他已登录设备将退出。"],
["Current password","当前密码"],["New password","新密码"],["Confirm new password","确认新密码"],["Change password","修改密码"],
["Current password is incorrect.","当前密码不正确。"],
["Use at least 8 characters for the new password.","新密码长度须为 不少于 8 个字符。"],
["New passwords do not match.","两次输入的新密码不一致。"],
["Changing password...","正在修改密码……"],
["Password changed. Use the new password next time you log in.","密码已修改，下次登录请使用新密码。"],
["Password change failed. Please try again.","密码修改失败，请重试。"],
["Homepage heading order","首页标题顺序"],["Section heading","栏目标题"],["Heading","标题（支持回车换行）"],
["Edit main headings in page order. Edit the material heading in Material and technology.","下方按首页显示顺序修改各栏目大标题。“材料与技术”的大标题请在对应栏目中修改。"],
["Website backend","网站管理后台"],
["Likesun Building Admin Login","Likesun Building 后台登录"],
["Use this panel to edit website copy, SEO fields, links and images.","管理网站文字、图片、链接和搜索展示信息。"],
["Username","账号"],["Password","密码"],["Login","登录"],
["Content manager","内容管理"],["Homepage content editor","网站内容管理"],
["Edit text directly. For images, paste a URL or upload a local image file.","按左侧分组选择栏目。图片可填写地址或上传；修改后请保存。界面语言切换不会翻译网站内容。"],
["View site","查看网站"],["Logout","退出登录"],["Edit sections","栏目导航"],["Editor sections","栏目导航"],["Save changes","保存修改"],
["Interface language","界面语言"],
["Current homepage","当前首页"],["Website settings","网站设置"],["Legacy content","旧版内容"],
["Material and technology","材料与技术"],
["Edit the homepage material section: heading, description, three features, illustration and link. Use line breaks in the heading. Save and refresh the homepage to view changes.","对应首页的材料与技术区域，可修改标题、介绍、三个特点、示意图和链接。主标题支持回车换行，保存后刷新首页查看。"],
["Section eyebrow","栏目小标题"],["Main heading (line breaks supported)","主标题（支持回车换行）"],["Introduction","介绍文字"],["Technical illustration","技术示意图"],["Image alternative text","图片替代文字"],["Image caption","图片下方说明"],["Bottom link text","底部链接文字"],["Bottom link URL","底部链接地址"],["Feature","技术特点"],["Feature title","特点标题"],["Feature description","特点说明"],
["SEO and domain","搜索展示与域名"],
["These fields update the browser title, meta description, canonical URL and social preview data.","设置浏览器标题、搜索摘要、网站标准地址及社交分享信息。"],
["Website title","网站标题"],["Meta description","搜索摘要"],["Open Graph title","分享标题"],["Open Graph description","分享摘要"],["Open Graph image","分享图片"],["Canonical URL","网站标准地址"],
["Brand and hero","品牌与首屏"],["Intro section","网站介绍"],["Segmented CTA buttons","快捷入口"],["Global facade markets","地区市场"],["Facade expertise","工程与技术服务"],["Projects and viewpoints","项目案例"],["Bottom action links","底部行动链接"],["Footer","页脚信息"],
["Brand name","品牌名称"],["Hero small heading","首屏小标题"],["Hero H1 title","首屏主标题"],["Hero background image","首屏背景图片"],["Intro H2 title","介绍标题"],["Intro description","介绍说明"],
["CTA","入口"],["Button label","按钮文字"],["Button URL","按钮链接"],["Section H2 title","栏目标题"],["Market","地区"],["Market label","地区名称"],["Market link URL","地区链接"],["Market image","地区图片"],["Image alt text","图片替代文字"],
["Section description","栏目说明"],["Expertise card","服务卡片"],["Card title","卡片标题"],["Card text","卡片说明"],["Card image","卡片图片"],["Discover link URL","详情链接地址"],["Discover link label","详情链接文字"],["Viewpoint card","项目卡片"],["Action link","行动链接"],["Link label","链接文字"],["Link URL","链接地址"],["Copyright text","版权文字"],["Footer link","页脚链接"],
["Legacy homepage fields. These fields are retained for the previous design and are not connected to the current homepage sections.","这些字段用于旧版首页，保留供参考；目前未接入新版首页的对应区域，修改后不会更新新版首页的这些内容。"],
["Paste image URL or upload a file","填写图片地址或上传文件"],["Choose image","选择图片"],["No image selected","尚未选择图片"],
["Uploading image...","正在上传图片……"],["Image uploaded. Remember to save changes.","图片已上传，请点击保存修改。"],["Upload failed","图片上传失败，请重试。"],
["Logging in...","正在登录……"],["Invalid username or password","账号或密码错误，请重试。"],["Invalid username or password.","账号或密码错误，请重试。"],["Login failed.","登录失败，请重试。"],
["Saving...","正在保存……"],["Saved. Refresh the homepage to see the latest content.","已保存，刷新网站页面即可查看已接入栏目的最新内容。"],["Save failed","保存失败，请重试。"],
["Request failed","请求失败，请重试。"],["Unauthorized","登录已失效，请重新登录。"],["Only PNG, JPG, WEBP and GIF images are allowed","仅支持 PNG、JPG、WEBP 和 GIF 图片。"],
["Backend API is not running. Please open this page from http://localhost:3000/admin.html after running npm start.","后台服务未启动，请双击“启动网站.bat”，再访问 http://localhost:3000/admin.html。"]
];
function t(value) {
  var pair = adminTranslations.find(function (item) { return item[0] === value || item[1] === value; });
  return pair ? pair[adminLanguage === "en" ? 0 : 1] : value;
}
function applyAdminLanguage() {
  document.documentElement.lang = adminLanguage === "en" ? "en" : "zh-CN";
  document.querySelectorAll("[data-admin-text]").forEach(function (node) { node.textContent = t(node.dataset.adminText); });
  document.querySelectorAll("[data-message]").forEach(function (node) { node.textContent = t(node.dataset.message); });
  document.querySelector(".section-sidebar").setAttribute("aria-label", t("Editor sections"));
  document.getElementById("admin-language").value = adminLanguage;
  if (typeof state !== "undefined" && state) renderEditor();
}
document.querySelectorAll("title, h1, h2, p, label > span, button, .header-actions a, .admin-language > span").forEach(function (node) {
  if (node.children.length === 0 && node.textContent.trim()) node.dataset.adminText = node.textContent.trim();
});
document.getElementById("admin-language").addEventListener("change", function (event) {
  adminLanguage = event.target.value === "en" ? "en" : "zh";
  try { localStorage.setItem("likesun-admin-language", adminLanguage); } catch (error) {}
  applyAdminLanguage();
});
applyAdminLanguage();
