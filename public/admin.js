var state = null;
var activeSectionIndex = 0;

var schema = [
  {
    title: "Material and technology",
    description: "Edit the homepage material section: heading, description, three features, illustration and link. Use line breaks in the heading. Save and refresh the homepage to view changes.",
    fields: [
      { path: "material.title", label: "Main heading (line breaks supported)", type: "textarea" },
      { path: "material.description", label: "Introduction", type: "textarea" },
      { path: "material.image", label: "Technical illustration", type: "image" },
      { path: "material.alt", label: "Image alternative text" },
      { path: "material.caption", label: "Image caption", type: "textarea" },
      { path: "material.linkLabel", label: "Bottom link text" },
      { path: "material.linkUrl", label: "Bottom link URL" }
    ],
    arrayPath: "material.points",
    itemName: "Feature",
    itemFields: [
      { key: "title", label: "Feature title" },
      { key: "text", label: "Feature description", type: "textarea" }
    ]
  },
  {
    title: "SEO and domain",
    description: "These fields update the browser title, meta description, canonical URL and social preview data.",
    fields: [
      { path: "site.title", label: "Website title" },
      { path: "site.description", label: "Meta description", type: "textarea" },
      { path: "site.ogTitle", label: "Open Graph title" },
      { path: "site.ogDescription", label: "Open Graph description", type: "textarea" },
      { path: "site.ogImage", label: "Open Graph image", type: "image" },
      { path: "site.canonical", label: "Canonical URL" }
    ]
  },
  {
    title: "Brand and hero",
    description: "Controls the logo text and first-screen message.",
    fields: [
      { path: "brand.name", label: "Brand name" },
      { path: "hero.kicker", label: "Hero small heading" },
      { path: "hero.title", label: "Hero H1 title", type: "textarea" },
      { path: "hero.backgroundImage", label: "Hero background image", type: "image" }
    ]
  },
  {
    title: "Intro section",
    fields: [
      { path: "intro.title", label: "Intro H2 title" },
      { path: "intro.text", label: "Intro description", type: "textarea" }
    ]
  },
  {
    title: "Segmented CTA buttons",
    arrayPath: "ctas",
    itemName: "CTA",
    fields: [
      { key: "label", label: "Button label" },
      { key: "url", label: "Button URL" }
    ]
  },
  {
    title: "Global facade markets",
    fields: [{ path: "markets.title", label: "Section H2 title" }],
    arrayPath: "markets.items",
    itemName: "Market",
    itemFields: [
      { key: "label", label: "Market label" },
      { key: "url", label: "Market link URL" },
      { key: "image", label: "Market image", type: "image" },
      { key: "alt", label: "Image alt text" }
    ]
  },
  {
    title: "Facade expertise",
    fields: [
      { path: "facades.title", label: "Section H2 title" },
      { path: "facades.text", label: "Section description", type: "textarea" }
    ],
    arrayPath: "facades.cards",
    itemName: "Expertise card",
    itemFields: [
      { key: "title", label: "Card title" },
      { key: "text", label: "Card text", type: "textarea" },
      { key: "image", label: "Card image", type: "image" },
      { key: "alt", label: "Image alt text" },
      { key: "url", label: "Discover link URL" },
      { key: "linkLabel", label: "Discover link label" }
    ]
  },
  {
    title: "Projects and viewpoints",
    fields: [{ path: "viewpoints.title", label: "Section H2 title" }],
    arrayPath: "viewpoints.cards",
    itemName: "Viewpoint card",
    itemFields: [
      { key: "title", label: "Card title" },
      { key: "image", label: "Card image", type: "image" },
      { key: "alt", label: "Image alt text" }
    ]
  },
  {
    title: "Bottom action links",
    arrayPath: "viewpoints.actions",
    itemName: "Action link",
    fields: [
      { key: "label", label: "Link label" },
      { key: "url", label: "Link URL" }
    ]
  },
  {
    title: "Footer",
    fields: [{ path: "footer.copyright", label: "Copyright text" }],
    arrayPath: "footer.links",
    itemName: "Footer link",
    itemFields: [
      { key: "label", label: "Link label" },
      { key: "url", label: "Link URL" }
    ]
  }
];

schema.unshift({
 title: "Homepage heading order",
 description: "Edit main headings in page order. Edit the material heading in Material and technology.",
 arrayPath: "homepageHeadings", itemName: "Section heading",
 fields: [{key:"title",label:"Heading",type:"textarea"}]
});
schema.forEach(function (section, index) {
  section.group = index <= 1 ? "Current homepage" : index === 2 ? "Website settings" : "Legacy content";
  if (index > 2) section.description = "Legacy homepage fields. These fields are retained for the previous design and are not connected to the current homepage sections.";
});
schema.splice(2, 0,
 {title:"Project case articles",group:"Current homepage",articleKind:"project",description:"Edit existing project articles or add new ones. Order here controls homepage cards. Save changes to publish."},
 {title:"Related news",group:"Current homepage",articleKind:"news",description:"Add and edit news articles. Order here controls homepage cards. Save changes to publish.",fields:[{path:"news.title",label:"Section H2 title"},{path:"news.description",label:"Section description",type:"textarea"}]}
);
schema.splice(4,0,{title:"Contact and social accounts",group:"Current homepage",contactAccounts:true,description:"Edit the contact email and add multiple accounts on each platform. For WhatsApp use an international phone number; for LinkedIn company pages use the full HTTPS URL. Save changes to publish.",fields:[{path:"contact.email",label:"Contact email"}]});
schema.splice(2,0,{"title":"Profile parameters","group":"Current homepage","fields":[{"path":"profileParameters.title","label":"Section H2 title"},{"path":"profileParameters.intro","label":"Section description","type":"textarea"},{"path":"profileParameters.notes","label":"Parameter scope notes","type":"textarea"},{"path":"profileParameters.request","label":"Enquiry requirements","type":"textarea"}],"arrayPath":"profileParameters.series","itemName":"Profile series","itemFields":[{"key":"name","label":"Series name"},{"key":"application","label":"Application"},{"key":"construction","label":"Construction"},{"key":"details","label":"Selection notes","type":"textarea"}]},{"title":"Technical evidence","group":"Current homepage","arrayPath":"profileParameters.evidence","itemName":"Evidence item","fields":[{"key":"name","label":"Parameter name"},{"key":"value","label":"Parameter value"},{"key":"scope","label":"Scope and conditions","type":"textarea"},{"key":"source","label":"Source reference","type":"textarea"}]});
schema.splice(2,0,{"title": "Weather and fire performance", "group": "Current homepage", "fields": [{"path": "durability.title", "label": "Section H2 title", "type": "textarea"}, {"path": "durability.description", "label": "Section description", "type": "textarea"}, {"path": "durability.note", "label": "Evidence note", "type": "textarea"}, {"path": "durability.image", "label": "Technical illustration", "type": "image"}, {"path": "durability.alt", "label": "Image alternative text"}, {"path": "durability.imageCaption", "label": "Image caption"}], "arrayPath": "durability.items", "itemName": "Technical item", "itemFields": [{"key": "title", "label": "Feature title"}, {"key": "text", "label": "Feature description", "type": "textarea"}]},{"title": "Manufacturing process", "group": "Current homepage", "fields": [{"path": "manufacturing.title", "label": "Section H2 title", "type": "textarea"}, {"path": "manufacturing.description", "label": "Section description", "type": "textarea"}, {"path": "manufacturing.imageNote", "label": "Image caption"}], "arrayPath": "manufacturing.steps", "itemName": "Technical item", "itemFields": [{"key": "title", "label": "Feature title"}, {"key": "text", "label": "Feature description", "type": "textarea"}, {"key": "image", "label": "Technical illustration", "type": "image"}, {"key": "alt", "label": "Image alternative text"}]});
schema.splice(2,0,{"title": "Studio referral", "group": "Current homepage", "fields": [{"path": "studio.title", "label": "Studio headline"}, {"path": "studio.label", "label": "Studio link text"}, {"path": "studio.url", "label": "Studio website URL"}]});
function getByPath(source, path) {
  return path.split(".").reduce(function (value, key) {
    return value && Object.prototype.hasOwnProperty.call(value, key) ? value[key] : undefined;
  }, source);
}

function setByPath(source, path, value) {
  var parts = path.split(".");
  var cursor = source;
  parts.forEach(function (part, index) {
    var isLast = index === parts.length - 1;
    if (isLast) {
      cursor[part] = value;
      return;
    }
    if (!cursor[part] || typeof cursor[part] !== "object") {
      cursor[part] = /^\d+$/.test(parts[index + 1]) ? [] : {};
    }
    cursor = cursor[part];
  });
}

function showMessage(node, text, type) {
  node.dataset.message = text || "";
  node.textContent = t(text || "");
  node.classList.remove("error", "success");
  if (type) node.classList.add(type);
}

function showLogin() {
  document.getElementById("loginPanel").hidden = false;
  document.getElementById("editorPanel").hidden = true;
}

function showEditor() {
  document.getElementById("loginPanel").hidden = true;
  document.getElementById("editorPanel").hidden = false;
}

async function api(path, options) {
  var response;
  try {
    response = await fetch(path, Object.assign({ credentials: "same-origin" }, options || {}));
  } catch (error) {
    error.isNetworkError = true;
    throw error;
  }
  if (!response.ok) {
    var text = await response.text();
    var message = text || "Request failed";
    try {
      var json = JSON.parse(text);
      message = json.error || message;
    } catch (error) {
      // Keep the plain text response when it is not JSON.
    }
    var requestError = new Error(message);
    requestError.status = response.status;
    throw requestError;
  }
  var type = response.headers.get("content-type") || "";
  return type.includes("application/json") ? response.json() : response.text();
}

function backendHelpMessage() {
  return t("Backend API is not running. Please open this page from http://localhost:3000/admin.html after running npm start.");
}

function createTextField(field, path) {
  var wrapper = document.createElement("label");
  wrapper.className = "field";

  var label = document.createElement("span");
  label.className = "field-label";
  label.textContent = t(field.label);
  wrapper.appendChild(label);

  var input = (field.type === "textarea" || field.type === "lines") ? document.createElement("textarea") : document.createElement("input");
  if (input.tagName === "INPUT") input.type = "text";
  var currentValue = getByPath(state, path);
  input.value = field.type === "lines" ? (currentValue || []).join("\n") : currentValue || "";
  input.addEventListener("input", function () {
    setByPath(state, path, field.type === "lines" ? input.value.split(/\r?\n/).filter(function(line){return line.trim();}) : input.value);
  });
  wrapper.appendChild(input);

  return wrapper;
}

function createImageField(field, path) {
  var wrapper = document.createElement("div");
  wrapper.className = "field image-field";

  var label = document.createElement("span");
  label.className = "field-label";
  label.textContent = t(field.label);
  wrapper.appendChild(label);

  var row = document.createElement("div");
  row.className = "image-row";

  var input = document.createElement("input");
  input.type = "text";
  input.placeholder = t("Paste image URL or upload a file");
  input.value = getByPath(state, path) || "";
  input.addEventListener("input", function () {
    setByPath(state, path, input.value);
    updatePreview(previewImage, input.value);
  });
  row.appendChild(input);

  var file = document.createElement("input");
  file.type = "file";
  file.accept = "image/*";
  file.addEventListener("change", async function () {
    if (!file.files || !file.files[0]) return;
    var saveMessage = document.getElementById("saveMessage");
    showMessage(saveMessage, "Uploading image...");
    var data = new FormData();
    data.append("image", file.files[0]);
    try {
      var result = await api("/api/upload", {
        method: "POST",
        body: data
      });
      input.value = result.url;
      setByPath(state, path, result.url);
      updatePreview(previewImage, result.url);
      showMessage(saveMessage, "Image uploaded. Remember to save changes.", "success");
    } catch (error) {
      showMessage(saveMessage, error.message || "Upload failed", "error");
    } finally {
      file.value = "";
    }
  });
  var uploadLabel = document.createElement("label");
  uploadLabel.className = "upload-picker";
  var uploadText = document.createElement("span");
  uploadText.textContent = t("Choose image");
  file.setAttribute("aria-label", t("Choose image"));
  uploadLabel.appendChild(uploadText);
  uploadLabel.appendChild(file);
  row.appendChild(uploadLabel);
  wrapper.appendChild(row);

  var preview = document.createElement("div");
  preview.className = "image-preview";
  var previewImage = document.createElement("img");
  previewImage.alt = "";
  preview.appendChild(previewImage);
  wrapper.appendChild(preview);
  updatePreview(previewImage, input.value);

  return wrapper;
}

function updatePreview(image, url) {
  if (!url) {
    image.removeAttribute("src");
    return;
  }
  image.src = url;
}

function createField(field, path) {
  if (field.type === "image") return createImageField(field, path);
  return createTextField(field, path);
}

function renderFields(container, fields) {
  if (!fields || !fields.length) return;
  var grid = document.createElement("div");
  grid.className = "field-grid";
  fields.forEach(function (field) {
    grid.appendChild(createField(field, field.path));
  });
  container.appendChild(grid);
}

function renderArray(section, config) {
  var fields = config.itemFields || config.fields || [];
  var items = getByPath(state, config.arrayPath) || [];
  items.forEach(function (item, index) {
    var card = document.createElement("div");
    card.className = "item-card";

    var title = document.createElement("h3");
    title.textContent = t(config.itemName) + " " + (index + 1);
    card.appendChild(title);

    var grid = document.createElement("div");
    grid.className = "field-grid";
    fields.forEach(function (field) {
      grid.appendChild(createField(field, config.arrayPath + "." + index + "." + field.key));
    });
    card.appendChild(grid);
    section.appendChild(card);
  });
}

function buildSection(config) {
  var section = document.createElement("section");
  section.className = "form-section";

  var heading = document.createElement("div");
  var title = document.createElement("h2");
  title.textContent = t(config.title);
  heading.appendChild(title);

  if (config.description) {
    var description = document.createElement("p");
    description.className = "section-description";
    description.textContent = t(config.description);
    heading.appendChild(description);
  }

  section.appendChild(heading);
  renderFields(section, config.fields && config.fields[0] && config.fields[0].path ? config.fields : []);
  if (config.arrayPath) renderArray(section, config);
  if (config.articleKind) renderArticleManager(section, config.articleKind);
  if (config.contactAccounts) renderContactAccounts(section);
  return section;
}

function renderTabs() {
  var tabs = document.getElementById("sectionTabs");
  tabs.innerHTML = "";

  var lastGroup = null;
  schema.forEach(function (config, index) {
    if (config.group !== lastGroup) {
      var groupHeading = document.createElement("p");
      groupHeading.className = "nav-group-heading";
      groupHeading.textContent = t(config.group);
      tabs.appendChild(groupHeading);
      lastGroup = config.group;
    }
    var button = document.createElement("button");
    button.type = "button";
    button.className = "section-tab" + (index === activeSectionIndex ? " active" : "");
    button.textContent = t(config.title);
    button.addEventListener("click", function () {
      activeSectionIndex = index;
      if (config.articleKind) articleManagerViews[config.articleKind].selectedId = null;
      renderEditor();
    });
    tabs.appendChild(button);
  });
}

function renderActiveSection() {
  var root = document.getElementById("activeSection");
  root.innerHTML = "";
  root.appendChild(buildSection(schema[activeSectionIndex] || schema[0]));
}

function renderEditor() {
  renderTabs();
  renderActiveSection();
}

async function loadContent() {
  state = await api("/api/content", { cache: "no-store" });
  renderEditor();
}

async function checkSession() {
  try {
    var session = await api("/api/session");
    if (session.authenticated) {
      showEditor();
      await loadContent();
    } else {
      showLogin();
    }
  } catch (error) {
    showLogin();
    showMessage(document.getElementById("loginMessage"), backendHelpMessage(), "error");
  }
}

document.getElementById("loginForm").addEventListener("submit", async function (event) {
  event.preventDefault();
  var message = document.getElementById("loginMessage");
  showMessage(message, "Logging in...");
  var form = new FormData(event.currentTarget);
  try {
    await api("/api/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        username: form.get("username"),
        password: form.get("password")
      })
    });
    showMessage(message, "");
    showEditor();
    await loadContent();
  } catch (error) {
    if (error.isNetworkError || error.status === 404 || error.status === 405) {
      showMessage(message, backendHelpMessage(), "error");
    } else if (error.status === 401) {
      showMessage(message, "Invalid username or password.", "error");
    } else {
      showMessage(message, error.message || "Login failed.", "error");
    }
  }
});

document.getElementById("logoutButton").addEventListener("click", async function () {
  await api("/api/logout", { method: "POST" }).catch(function () {});
  showLogin();
});

document.getElementById("contentForm").addEventListener("submit", async function (event) {
  event.preventDefault();
  var message = document.getElementById("saveMessage");
  showMessage(message, "Saving...");
  try {
    state.updatedAt = new Date().toISOString();
    await api("/api/content", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(state)
    });
    showMessage(message, "Saved. Refresh the homepage to see the latest content.", "success");
  } catch (error) {
    showMessage(message, error.message || "Save failed", "error");
  }
});

checkSession();

document.getElementById("passwordForm").addEventListener("submit", async function(event) {
 event.preventDefault();
 var form=event.currentTarget, message=document.getElementById("passwordMessage"), button=form.querySelector("button");
 var data=new FormData(form);
 if(data.get("newPassword")!==data.get("confirmPassword")){showMessage(message,"New passwords do not match.","error");return;}
 button.disabled=true;
 showMessage(message,"Changing password...");
 try {await api("/api/password",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({currentPassword:data.get("currentPassword"),newPassword:data.get("newPassword"),confirmPassword:data.get("confirmPassword")})});form.reset();showMessage(message,"Password changed. Use the new password next time you log in.","success");}
 catch(error){showMessage(message,error.message || "Password change failed. Please try again.","error");}
 finally{button.disabled=false;}
});
