(function () {
  function getValue(source, path) {
    return path.split(".").reduce(function (value, key) {
      return value && Object.prototype.hasOwnProperty.call(value, key) ? value[key] : undefined;
    }, source);
  }

  function setText(selector, value) {
    if (typeof value !== "string") return;
    document.querySelectorAll(selector).forEach(function (node) {
      node.textContent = value;
    });
  }

  function safeUrl(value) {
    if (typeof value !== "string") return "";
    var url = value.trim();
    if (!url) return "";
    if (/^(https?:|mailto:|#|\/(?!\/)|[A-Za-z0-9._/?=&%-]+$)/.test(url)) return url;
    return "";
  }

  function setHref(element, value) {
    var url = safeUrl(value);
    if (url) element.setAttribute("href", url);
  }

  function setImage(element, value, alt) {
    var url = safeUrl(value);
    if (url) element.setAttribute("src", url);
    if (typeof alt === "string") element.setAttribute("alt", alt);
  }

  function setBackground(element, value) {
    var url = safeUrl(value);
    if (url) {
      element.style.setProperty("--hero-image", 'url("' + url.replace(/"/g, "%22") + '")');
    }
  }

  var DEFAULT_ARTICLES = {
  "who-we-are": {
    "eyebrow": "Who we are",
    "title": "Pioneering Low-Carbon Facade Technology from China",
    "lead": "Likesun Building is more than a curtain wall profile manufacturer. We combine original aluminum-plastic co-extrusion technology, proven public-project experience and an experienced facade engineering team to serve global developers, contractors and design firms.",
    "summary": "Our curtain wall profile systems are built on three strengths: proprietary research and development, experience in landmark public buildings and in-house facade engineering.",
    "heroImage": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2100&q=88",
    "sections": [
      {
        "title": "Proprietary Technology",
        "image": "assets/images/low-carbon-facade.jpg",
        "imageAlt": "Modern architecture with glazed curtain walls and metal facade panels",
        "paragraphs": [
          "As an originator of aluminum-plastic co-extrusion profile technology in China, we hold independent intellectual property across multi-cavity structural design, durable aluminum-plastic bonding formulations and weather resistance across diverse climates.",
          "Unlike suppliers that only imitate profile shapes, our system was developed from material principles and structural mechanics, then refined through large-scale public building applications."
        ]
      },
      {
        "title": "Experience in Major Infrastructure Projects",
        "image": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1100&q=82",
        "imageAlt": "Facade engineers reviewing drawings and project calculations",
        "paragraphs": [
          "Our technical team includes senior architectural and structural engineers with experience in airports, high-speed railway hubs, national stadiums and supertall landmarks.",
          "This background allows us to approach facade systems from a full architectural design perspective, with a practical understanding of structural safety, energy efficiency, durability and regulatory compliance."
        ]
      },
      {
        "title": "A technical partner for overseas projects",
        "image": "assets/images/global-partnership-map.png",
        "imageAlt": "World map with arrows from China to overseas markets, representing global technical services",
        "paragraphs": [
          "For global clients, we act as a professional technical partner rather than a simple product supplier. We support thermal simulation, U-value calculation, wind load verification, customized BIM connection details, local code adaptation, life cycle carbon assessment and optimization and on-site guidance.",
          "Our goal is to help project owners, contractors and design firms address high energy consumption, carbon-related costs, challenging climates and gaps in technical support."
        ]
      }
    ]
  },
  "technology": {
    "eyebrow": "Technology",
    "title": "Engineering Support for Facade Projects Worldwide",
    "lead": "Our senior facade engineers bring experience in major public infrastructure. From preliminary design checks to on-site construction support, we apply expertise gained on airport, stadium and high-rise projects worldwide.",
    "summary": "A full engineering support system helps clients move from product selection to compliant, buildable and energy-efficient facade delivery.",
    "heroImage": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2100&q=88",
    "sections": [
      {
        "title": "Structural Wind Load Calculations",
        "image": "assets/images/technology-wind-load-coextrusion.png",
        "paragraphs": [
          "We verify mullion systems against local wind load standards, taking building height and curtain wall spans into account. Calculations cover wind resistance, shear capacity and structural deflection.",
          "We deliver standardized calculation documents to support facade safety under extreme wind conditions and meet strict public-project acceptance criteria.",
          "Provide building height, spans, support conditions and design wind pressure. Agree the structural review scope and required calculation documents."
        ],
        "imageAlt": "Structural Wind Load Calculations — conceptual aluminum–plastic co-extruded profile diagram"
      },
      {
        "title": "Thermal Simulation and U-Value Calculations",
        "paragraphs": [
          "We simulate the thermal performance of complete window and facade systems using aluminum-plastic co-extruded profiles with a continuous thermal break, taking local climate conditions into account.",
          "The output includes accurate U-value calculation and thermal performance reports for energy codes, passive-house targets and nearly zero-energy building requirements.",
          "Provide project climate, target U-value, section geometry, glazing build-up and assembly dimensions. Confirm whether results refer to the profile, frame or complete window."
        ],
        "image": "assets/images/technology-thermal-coextrusion.png",
        "imageAlt": "Thermal Simulation and U-Value Calculations — conceptual aluminum–plastic co-extruded profile diagram"
      },
      {
        "title": "BIM Modeling and Connection Detailing",
        "image": "assets/images/technology-bim-coextrusion.png",
        "paragraphs": [
          "Our experienced facade designers develop customized mullion connections, splice details, perimeter interfaces, BIM construction drawings and fabrication details.",
          "Detailed coordination helps prevent assembly errors, accommodates complex facade geometries and long spans, and reduces on-site rework.",
          "Provide facade drawings and structural interfaces. Confirm the scope of connection, fabrication and BIM coordination before detailing begins."
        ],
        "imageAlt": "BIM Modeling and Connection Detailing — conceptual aluminum–plastic co-extruded profile diagram"
      },
      {
        "title": "Life Cycle Assessment and EPD Support",
        "paragraphs": [
          "In response to EU CBAM and global green building certification requirements, we provide life cycle carbon footprint calculation and Environmental Product Declaration support.",
          "Support can include preparation of material and carbon data for project assessment. Any certified EPD, certification or regulatory acceptance requires the relevant verification process.",
          "Provide material quantities, production information and reporting requirements. Assessment boundaries, third-party verification and declaration responsibilities must be defined separately."
        ],
        "image": "assets/images/technology-lifecycle-coextrusion.png",
        "imageAlt": "Life Cycle Assessment and EPD Support — conceptual aluminum–plastic co-extruded profile diagram"
      },
      {
        "title": "Local Code Compliance and On-Site Guidance",
        "paragraphs": [
          "Our team understands design codes, fire-safety standards and energy-efficiency requirements across the Middle East, EU, Southeast Asia, Australia and New Zealand.",
          "We localize product performance, structural design and acceptance documents, then support installation briefings, guidance on critical connections and on-site troubleshooting throughout the construction cycle.",
          "Provide the project location, applicable specifications and installation details. Technical support does not replace approvals by the responsible local designer or authority."
        ],
        "image": "assets/images/technology-compliance-coextrusion.png",
        "imageAlt": "Local Code Compliance and On-Site Guidance — conceptual aluminum–plastic co-extruded profile diagram"
      }
    ]
  },
  "product": {
    "eyebrow": "Product",
    "title": "Low-Carbon Aluminum-Plastic Curtain Wall Profiles",
    "lead": "Our product range centers on curtain wall mullion systems, complemented by energy-efficient window and door profiles. Together, they create lighter, lower-carbon building envelopes with improved thermal insulation.",
    "summary": "Curtain wall mullions are the main product focus, while supporting window and door profiles complete the wider building-envelope package.",
    "heroImage": "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=2100&q=88",
    "sections": [
      {
        "title": "Curtain wall mullion systems",
        "image": "assets/images/product-glass-curtain-wall.jpg",
        "bullets": [
          "Standard Mullions and Transoms: reliable facade profiles for airports, campuses, hospitals, commercial complexes and civic buildings.",
          "Coastal Corrosion-Resistant Series: weather-resistant and corrosion-resistant surface treatments for coastal, island and humid environments with high salt exposure.",
          "Ultra-Low U-Value Passive Series: a continuous thermal break across the profile for passive houses, nearly zero-energy buildings and other high-performance building envelopes.",
          "Unitized Curtain Wall Profiles: compatible profile solutions for unitized facade modules, large spans and repeatable high-rise installation workflows."
        ],
        "imageAlt": "Glass curtain walls with clearly defined mullions and transoms on high-rise buildings"
      },
      {
        "title": "Supporting window and door profiles",
        "bullets": [
          "Casement and sliding window profiles provide consistent thermal insulation throughout the building envelope.",
          "Entrance and partition door profiles can be supplied for public areas, supporting facade packages and project-specific matching needs."
        ],
        "image": "assets/images/product-american-casement-window.jpg",
        "imageAlt": "Close-up of modern divided-light casement windows on a residential building in Painted Post, New York",
        "caption": "Photo: Stilfehler / Wikimedia Commons · CC BY-SA 4.0 (creativecommons.org/licenses/by-sa/4.0)"
      },
      {
        "title": "Core performance advantages",
        "image": "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=82",
        "bullets": [
          "Evaluate thermal performance using the selected profile, glazing and whole-system configuration.",
          "Compare aluminum quantity and unit weight under equivalent structural requirements.",
          "Review handling, transport and installation needs with the profile dimensions and project quantities.",
          "Request supporting documentation for weather resistance, durability and material performance."
        ]
      },
      {
        "title": "What to Send for Profile Selection",
        "bullets": [
          "Project country and city, building use and project stage.",
          "Application: curtain wall mullions and transoms, windows or doors.",
          "Available drawings, section interfaces, glazing build-up and intended opening sizes.",
          "Target U-value, spans, support conditions and design wind pressure, where available.",
          "Estimated quantities, surface finish and delivery requirements."
        ]
      },
      {
        "title": "Confirm the Product Before You Specify",
        "paragraphs": [
          "Request section drawings, dimensions, material specifications and unit weight for the selected profile. Confirm fabrication, connection, sealing and hardware compatibility before substituting an existing section.",
          "Thermal and structural performance depend on the actual assembly and project conditions. Tooling, minimum quantities, finish options and lead time are confirmed in a project-specific quotation."
        ]
      }
    ]
  },
  "market-middle-east": {
    "eyebrow": "Global Markets",
    "title": "Middle East (Saudi Arabia, UAE, Kuwait)",
    "lead": "",
    "summary": "",
    "heroImage": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=2100&q=88",
    "sections": [
      {
        "title": "Local Challenges",
        "image": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1100&q=82",
        "imageAlt": "Middle East: high-temperature facade performance",
        "bullets": [
          "Year-round extreme heat and intense UV exposure result in high cooling energy consumption and heavy air-conditioning loads.",
          "Strong UV radiation and windblown sand accelerate aging, chalking and delamination in conventional profiles, shortening service life and increasing maintenance costs.",
          "Market access requirements, including SASO and ESMA standards, set demanding criteria for thermal performance and fire safety.",
          "Large infrastructure projects, including new cities, airports and commercial complexes, require structural safety, wind resistance and efficient delivery."
        ]
      },
      {
        "title": "Our Solutions",
        "bullets": [
          "Our aluminum-plastic co-extruded mullions feature a continuous thermal break across the profile, reducing U-values by over 30% compared with conventional thermal break profiles and significantly lowering cooling energy consumption in hot climates.",
          "The modified, weather-resistant core formulation provides UV resistance, resistance to windblown sand and stability at high temperatures. A design service life of over 25 years helps reduce maintenance costs.",
          "Our products comply with SASO 2874 and other local thermal insulation standards. We provide test reports, thermal calculations and compliance support for local project approval and acceptance.",
          "Our senior engineers draw on experience in large public buildings to provide wind load calculations, customized BIM connection details and on-site construction guidance, supporting efficient infrastructure delivery."
        ]
      }
    ]
  },
  "market-asia-rcep": {
    "eyebrow": "Global Markets",
    "title": "Southeast Asia RCEP (Vietnam, Malaysia, Singapore)",
    "lead": "",
    "summary": "",
    "heroImage": "assets/images/market-asia-singapore.jpg",
    "sections": [
      {
        "title": "Local Challenges",
        "image": "assets/images/market-asia-singapore.jpg",
        "imageAlt": "Marina Bay Sands and the ArtScience Museum in Singapore",
        "bullets": [
          "Year-round heat, humidity and coastal salt spray leave conventional profiles vulnerable to oxidation and peeling coatings.",
          "High cooling energy consumption makes energy performance a priority, with certifications such as Singapore Green Mark setting clear efficiency requirements.",
          "National standards vary, including Singapore’s SS 299 and Malaysia’s MS standards. Local fabricators may also lack the technical capacity and specialist support needed for detailed drawings.",
          "Heavy rainfall and strong winds during typhoon seasons demand high levels of watertightness, airtightness and wind resistance."
        ]
      },
      {
        "title": "Our Solutions",
        "bullets": [
          "Weather-resistant, corrosion-resistant surface treatments and an integrated aluminum-plastic structure provide protection against coastal salt spray and humidity. The system has passed a 500-hour neutral salt spray test.",
          "Continuous thermal insulation across the profile reduces building cooling loads and meets the energy performance criteria of local green building certifications.",
          "Our familiarity with Southeast Asian building codes allows us to adapt performance specifications to local requirements. We provide BIM construction drawings and connection details to support local fabricators.",
          "The integrated co-extruded structure provides bending and shear resistance. Combined with project-specific wind load verification, it meets the structural demands of coastal areas exposed to typhoons."
        ]
      }
    ]
  },
  "market-eu": {
    "eyebrow": "Global Markets",
    "title": "European Union (Germany, Spain, France)",
    "lead": "",
    "summary": "",
    "heroImage": "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=2100&q=88",
    "sections": [
      {
        "title": "Local Challenges",
        "image": "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1100&q=82",
        "imageAlt": "European Union: low carbon, low U-value and CBAM readiness",
        "bullets": [
          "The EU Carbon Border Adjustment Mechanism (CBAM) adds carbon-related costs to aluminum-intensive profiles, reducing the price competitiveness of imported products.",
          "The Energy Performance of Buildings Directive (EPBD) and passive house standards place demanding thermal performance requirements on building envelopes, including low U-values.",
          "Life cycle assessment (LCA) data and Environmental Product Declarations (EPDs) are increasingly required for green building projects and public procurement.",
          "Design firms and general contractors need comprehensive technical support, including thermal simulation, structural verification and adaptation to applicable standards."
        ]
      },
      {
        "title": "Our Solutions",
        "bullets": [
          "Using approximately 40% less aluminum for equivalent structural strength reduces the product’s life cycle carbon footprint and helps lower clients’ CBAM-related costs.",
          "Very low thermal transmittance (U-values) supports the stringent energy performance requirements of passive houses and nearly zero-energy buildings, as well as the EU EPBD.",
          "We provide LCA services and standardized EPD reports to support LEED, BREEAM and other green building certification applications.",
          "Our engineers have experience at leading design firms and provide thermal simulation, structural calculations, customized BIM connection details and support for local building codes, addressing the needs of designers and general contractors."
        ]
      }
    ]
  },
  "market-eastern-europe": {
    "eyebrow": "Global Markets",
    "title": "Eastern Europe (Poland, Romania, Hungary)",
    "lead": "",
    "summary": "",
    "heroImage": "assets/images/market-eastern-europe-moscow.jpg",
    "sections": [
      {
        "title": "Local Challenges",
        "image": "assets/images/market-eastern-europe-moscow.jpg",
        "imageAlt": "Saint Basil's Cathedral in Moscow, Eastern Europe",
        "bullets": [
          "Long, harsh winters demand effective thermal insulation. Conventional thermal break profiles can struggle to meet increasingly stringent local energy standards, such as Poland’s WT 2020.",
          "As energy standards align with EU requirements, building envelopes face increasing compliance demands.",
          "High local material costs create strong demand for cost-effective products and solutions.",
          "Limited access to specialist facade engineering leaves gaps in support from initial design through construction."
        ]
      },
      {
        "title": "Our Solutions",
        "bullets": [
          "Continuous insulation across the profile delivers strong thermal performance, meets local U-value limits and reduces winter heating energy consumption in cold climates.",
          "Our products and technical solutions comply with the EU EPBD and national energy codes. We provide thermal performance test reports and compliance documentation.",
          "Lightweight profiles reduce transport and lifting costs while maintaining structural strength, offering a cost-effective option for local projects.",
          "We provide support from detailed design and structural calculations through on-site construction guidance, helping address gaps in local facade engineering expertise."
        ]
      }
    ]
  },
  "market-anz": {
    "eyebrow": "Global Markets",
    "title": "Australia & New Zealand",
    "lead": "",
    "summary": "",
    "heroImage": "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=2100&q=88",
    "sections": [
      {
        "title": "Local Challenges",
        "image": "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1100&q=82",
        "imageAlt": "Australia & New Zealand: durability, compliance and stable supply",
        "bullets": [
          "Intense UV exposure and large daily temperature variations can accelerate aging and fading in conventional profiles, reducing durability.",
          "Australia’s National Construction Code (NCC) and AS/NZS standards set stringent requirements for fire safety, wind resistance and structural performance.",
          "Green Star and other local green building certifications set requirements for the environmental impact, carbon footprint and durability of building materials.",
          "Local building material supply chains face high costs and long lead times."
        ]
      },
      {
        "title": "Our Solutions",
        "bullets": [
          "A modified, weather-resistant formulation and high-performance surface treatments resist UV exposure and thermal cycling, supporting stable performance and a service life of over 25 years.",
          "Our products meet applicable AS/NZS standards. We provide fire, wind resistance and structural performance test reports to support compliance assessments and project acceptance.",
          "Our low-carbon design uses less aluminum to reduce overall project emissions. Carbon footprint documentation supports Green Star certification applications.",
          "Integrated product supply and technical services offer a cost-effective alternative to high-cost local supply chains, with reliable lead times."
        ]
      }
    ]
  },
  "market-africa-central-asia": {
    "eyebrow": "Global Markets",
    "title": "Africa & Central Asia",
    "lead": "",
    "summary": "",
    "heroImage": "assets/images/market-africa-pyramids.jpg",
    "sections": [
      {
        "title": "Local Challenges",
        "image": "assets/images/market-africa-pyramids.jpg",
        "imageAlt": "Pyramids of Giza in Egypt at sunset",
        "bullets": [
          "Climates vary widely, from extreme heat and intense sunlight to severe cold at high elevations. Conventional profiles may not perform consistently across these conditions.",
          "Infrastructure projects often face limited technical support, inconsistent construction practices and a shortage of specialist facade guidance.",
          "Price-sensitive markets require durable products that keep long-term operating and maintenance costs under control.",
          "Diverse national standards and limited local compliance expertise can complicate project approval and acceptance."
        ]
      },
      {
        "title": "Our Solutions",
        "bullets": [
          "A design suited to diverse climates provides thermal insulation in both extreme heat and severe cold, addressing the region’s contrasting conditions.",
          "Our senior engineers provide design optimization, construction briefings and on-site troubleshooting to support construction quality and successful project delivery.",
          "An integrated co-extruded structure offers weather and corrosion resistance, with a design service life of over 25 years to reduce life cycle operating and maintenance costs.",
          "We tailor standards compliance and certification support to each national market, helping clients navigate project approval and acceptance."
        ]
      }
    ]
  },
  "project-airport": {
    "eyebrow": "Flagship Project: Guangzhou Baiyun International Airport",
    "title": "Airports & Transport Hubs",
    "lead": "",
    "summary": "",
    "heroImage": "assets/images/project-baiyun-airport.jpg",
    "sections": [
      {
        "title": "Project Overview",
        "paragraphs": [
          "As one of China’s three major international aviation hubs, Guangzhou Baiyun International Airport features a large-span glass curtain wall system for its terminal buildings, making it a major example of large-scale public transport infrastructure. With heavy passenger traffic, wide structural spans, extensive open and semi-open areas, and year-round uninterrupted operation, it imposes stringent requirements on the structural safety, energy efficiency and weather resistance of the curtain wall envelope."
        ],
        "image": "assets/images/baiyun-detail-1.jpg",
        "imageAlt": "Guangzhou Baiyun International Airport terminal exterior"
      },
      {
        "title": "Products Used",
        "paragraphs": [
          "Aluminum-plastic co-extruded curtain wall mullion system"
        ]
      },
      {
        "title": "Core Advantages",
        "bullets": [
          "The integral co-extruded structure delivers excellent bending and shear resistance, meets the structural load and deflection control requirements of large-span curtain walls, and supports facade structural safety across large open spaces.",
          "The continuous thermal break design effectively blocks metal thermal bridges, significantly reduces air conditioning energy consumption in the large terminal space, and supports energy-efficient operation in major transport facilities.",
          "The weather-resistant modified core material paired with high-performance surface treatment adapts to long-term exposure to sunlight, windblown sand and temperature fluctuations in open and semi-open transportation buildings, extending the service life of the facade."
        ],
        "image": "assets/images/baiyun-detail-2.jpg",
        "imageAlt": "Guangzhou Baiyun International Airport terminal exterior — another view"
      }
    ]
  },
  "project-stadium": {
    "eyebrow": "Flagship Project: Guangzhou Asian Games Town Gymnasium",
    "title": "Stadiums & Sports Venues",
    "lead": "",
    "summary": "",
    "heroImage": "assets/images/project-asian-games.jpg",
    "sections": [
      {
        "title": "Project Overview",
        "paragraphs": [
          "As an official competition venue for the Asian Games, Guangzhou Asian Games Town Gymnasium is a large Class A sports facility equipped with large-span curved curtain walls and skylights. Serving both competitive events and public fitness purposes, it sets high standards for the structural stability of the curtain wall system, indoor thermal comfort and long-term operation and maintenance costs."
        ],
        "image": "assets/images/asian-games-detail-1.jpg",
        "imageAlt": "Guangzhou Asian Games Town Gymnasium exterior"
      },
      {
        "title": "Products Used",
        "paragraphs": [
          "Aluminum-plastic co-extruded curtain wall mullions and supporting profiles"
        ]
      },
      {
        "title": "Core Advantages",
        "bullets": [
          "The monolithic co-extrusion structure provides strong wind resistance and resistance to deformation, supports the structural load of large-span curved curtain walls, and accommodates the column-free open space design of stadiums.",
          "The continuous continuous thermal insulation layer effectively improves the thermal insulation performance of the curtain wall, enhances indoor thermal comfort in spectator and competition areas, and greatly reduces the air conditioning operating cost of the venue.",
          "The highly weather-resistant formula maintains stable performance after thousands of thermal cycles. The facade resists aging, chalking and interface delamination after long-term use, significantly reducing the life cycle maintenance cost of the stadium."
        ],
        "image": "assets/images/asian-games-detail-2.jpg",
        "imageAlt": "Guangzhou Asian Games Town Gymnasium exterior — another view"
      }
    ]
  },
  "project-commercial": {
    "eyebrow": "Flagship Project: Administration Building of South China University of Technology",
    "title": "Commercial Complexes & Office Buildings",
    "lead": "",
    "summary": "",
    "heroImage": "assets/images/project-scut-admin.jpg",
    "sections": [
      {
        "title": "Project Overview",
        "paragraphs": [
          "South China University of Technology is a key university under the national \"985 Project\". Its administration building, as the core office facility on campus, is built in line with green campus standards. Combining day-to-day office functions with a prominent architectural identity, it has high requirements for building energy efficiency, structural quality and facade durability."
        ],
        "image": "assets/images/project-scut-admin.jpg",
        "imageAlt": "Administration Building of South China University of Technology"
      },
      {
        "title": "Products Used",
        "paragraphs": [
          "Aluminum-plastic co-extruded curtain wall mullion system"
        ]
      },
      {
        "title": "Core Advantages",
        "bullets": [
          "Adapted to the hot summer and warm winter climate, the continuous thermal break structure significantly reduces annual cooling energy consumption of office buildings and meets the energy-saving target of the green campus initiative.",
          "The integrally co-extruded mullions provide stable structural strength, satisfy the facade module layout and deflection control requirements of office building curtain walls, and ensure clean lines and spacious interiors.",
          "The highly weather-resistant and anti-corrosion system maintains stable facade appearance and performance over time, supports the long-term operational needs of campus buildings, and reduces disruption to daily office activities during maintenance."
        ],
        "image": "assets/images/scut-admin-detail-2.jpg",
        "imageAlt": "Administration Building of South China University of Technology — another view"
      }
    ]
  },
  "project-green-public": {
    "eyebrow": "Flagship Project: New Campus of a Provincial Grade-A General Hospital",
    "title": "Green & Low-Carbon Public Buildings",
    "lead": "",
    "summary": "",
    "heroImage": "assets/images/project-dapeng-hospital.jpg",
    "sections": [
      {
        "title": "Project Overview",
        "paragraphs": [
          "Built in compliance with the national two-star green building standard, this new campus of a provincial grade-A general hospital is a public medical facility operating 24/7 all year round. Medical buildings have extremely high requirements for the energy efficiency, airtightness and operational stability of the building envelope, making them a representative application for green, low-carbon public buildings."
        ],
        "image": "assets/images/project-dapeng-hospital.jpg",
        "imageAlt": "Shenzhen Dapeng Hospital exterior"
      },
      {
        "title": "Products Used",
        "paragraphs": [
          "Aluminum-plastic co-extruded low-carbon thermal insulation curtain wall mullion system"
        ]
      },
      {
        "title": "Core Advantages",
        "bullets": [
          "A very low U-value reduces the hospital’s annual heating and cooling energy consumption, supports green hospital energy performance criteria and helps meet carbon reduction targets.",
          "The integral aluminum-plastic bond has no splice gaps, delivering excellent curtain wall airtightness and watertightness to meet the high cleanliness requirements of medical buildings.",
          "A design service life of over 25 years and minimal performance degradation help reduce disruption to patient care during maintenance and refurbishment."
        ],
        "image": "assets/images/dapeng-detail-2.jpg",
        "imageAlt": "Shenzhen Dapeng Hospital exterior — another view"
      }
    ]
  }
};

  var articleStore = Object.assign({}, DEFAULT_ARTICLES);

  function mergeArticles(content) {
    articleStore = Object.assign({}, DEFAULT_ARTICLES);
    (content.articles || []).forEach(function (article) {
      if (article && article.id) articleStore[article.id] = article;
    });
  }

  function appendParagraph(root, text) {
    if (typeof text !== "string" || !text.trim()) return;
    var paragraph = document.createElement("p");
    paragraph.textContent = text;
    root.appendChild(paragraph);
  }

  function appendBullets(root, bullets) {
    if (!Array.isArray(bullets) || !bullets.length) return;
    var list = document.createElement("ul");
    bullets.forEach(function (item) {
      if (typeof item !== "string" || !item.trim()) return;
      var bullet = document.createElement("li");
      bullet.textContent = item;
      list.appendChild(bullet);
    });
    root.appendChild(list);
  }

  function renderArticle(article) {
    var modal = document.getElementById("article-modal");
    if (!modal || !article) return;
    setText("[data-article-eyebrow]", article.eyebrow || "");
    setText("[data-article-title]", article.title || "");
    setText("[data-article-lead]", article.lead || "");

    var body = modal.querySelector("[data-article-body]");
    body.innerHTML = "";
    (article.sections || []).forEach(function (section) {
      var sectionNode = document.createElement("section");
      if (section.title) {
        var title = document.createElement("h3");
        title.textContent = section.title;
        sectionNode.appendChild(title);
      }
      (section.paragraphs || []).forEach(function (paragraph) {
        appendParagraph(sectionNode, paragraph);
      });
      appendBullets(sectionNode, section.bullets);
      body.appendChild(sectionNode);
    });
  }

  function openArticle(id) {
    var article = articleStore[id];
    var modal = document.getElementById("article-modal");
    if (!article || !modal) return false;
    renderArticle(article);
    modal.hidden = false;
    document.body.classList.add("modal-open");
    var close = modal.querySelector(".article-close");
    if (close) close.focus();
    return true;
  }

  function closeArticle() {
    var modal = document.getElementById("article-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (articleIdFromHash(window.location.hash)) {
      window.history.pushState(null, "", window.location.pathname + window.location.search);
    }
  }

  function articleIdFromHash(hash) {
    var value = (hash || "").replace(/^#/, "");
    if (!value) return "";
    if (articleStore[value]) return value;
    if (value.indexOf("article-") === 0 && articleStore[value.slice(8)]) return value.slice(8);
    return "";
  }

  function openArticleFromHash() {
    var id = articleIdFromHash(window.location.hash);
    if (id) {
      openArticle(id);
      return;
    }
    closeArticle();
  }

  function applyContent(content) {
    if (!content || typeof content !== "object") return;
    mergeArticles(content);

    var site = content.site || {};
    if (site.title) document.title = site.title;
    if (site.description) {
      var description = document.getElementById("meta-description");
      if (description) description.setAttribute("content", site.description);
    }
    if (site.ogTitle) {
      var ogTitle = document.getElementById("og-title");
      if (ogTitle) ogTitle.setAttribute("content", site.ogTitle);
    }
    if (site.ogDescription) {
      var ogDescription = document.getElementById("og-description");
      if (ogDescription) ogDescription.setAttribute("content", site.ogDescription);
    }
    if (site.ogImage) {
      var ogImage = document.getElementById("og-image");
      if (ogImage) ogImage.setAttribute("content", safeUrl(site.ogImage) || ogImage.getAttribute("content"));
    }
    if (site.canonical) {
      var canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) canonical.setAttribute("href", safeUrl(site.canonical) || canonical.getAttribute("href"));
    }

    document.querySelectorAll("[data-content]").forEach(function (node) {
      var value = getValue(content, node.getAttribute("data-content"));
      if (typeof value === "string") node.textContent = value;
    });

    document.querySelectorAll("[data-image-bg]").forEach(function (node) {
      setBackground(node, getValue(content, node.getAttribute("data-image-bg")));
    });

    (content.ctas || []).forEach(function (item, index) {
      var cta = document.querySelector('[data-cta="' + index + '"]');
      if (!cta) return;
      setHref(cta, item.url);
      cta.removeAttribute("data-article-link");
      setText('[data-cta="' + index + '"] [data-label]', item.label);
    });

    ((content.markets || {}).items || []).forEach(function (item, index) {
      var card = document.querySelector('[data-market="' + index + '"]');
      if (!card) return;
      setHref(card, item.url);
      card.removeAttribute("data-article-link");
      setText('[data-market="' + index + '"] [data-label]', item.label);
      var image = card.querySelector("[data-image]");
      if (image) setImage(image, item.image, item.alt);
    });

    ((content.facades || {}).cards || []).forEach(function (item, index) {
      var card = document.querySelector('[data-expertise="' + index + '"]');
      if (!card) return;
      setText('[data-expertise="' + index + '"] [data-title]', item.title);
      setText('[data-expertise="' + index + '"] [data-text]', item.text);
      var image = card.querySelector("[data-image]");
      if (image) setImage(image, item.image, item.alt);
      var link = card.querySelector("[data-link]");
      if (link) {
        setHref(link, item.url);
        setText('[data-expertise="' + index + '"] [data-label]', item.linkLabel || "Discover");
      }
    });

    ((content.viewpoints || {}).cards || []).forEach(function (item, index) {
      var card = document.querySelector('[data-viewpoint="' + index + '"]');
      if (!card) return;
      if (item.url) setHref(card, item.url);
      setText('[data-viewpoint="' + index + '"] [data-title]', item.title);
      var image = card.querySelector("[data-image]");
      if (image) setImage(image, item.image, item.alt);
    });

    ((content.viewpoints || {}).actions || []).forEach(function (item, index) {
      var action = document.querySelector('[data-action="' + index + '"]');
      if (!action) return;
      setHref(action, item.url);
      setText('[data-action="' + index + '"] [data-label]', item.label);
    });

    ((content.footer || {}).links || []).forEach(function (item, index) {
      var link = document.querySelector('[data-footer-link="' + index + '"]');
      if (!link) return;
      setHref(link, item.url);
      if (typeof item.label === "string") link.textContent = item.label;
    });

    openArticleFromHash();
  }

  async function loadContent() {
    if (window.__SITE_CONTENT__) {
      applyContent(window.__SITE_CONTENT__);
      return;
    }

    try {
      var response = await fetch("/api/content", { cache: "no-store" });
      if (!response.ok) {
        openArticleFromHash();
        return;
      }
      applyContent(await response.json());
    } catch (error) {
      openArticleFromHash();
      return;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadContent);
  } else {
    loadContent();
  }

  document.addEventListener("click", function (event) {
    var close = event.target.closest("[data-close-article]");
    if (close) {
      event.preventDefault();
      closeArticle();
      return;
    }

    var articleLink = event.target.closest("[data-article-link]");
    if (!articleLink) return;
    var id = articleLink.getAttribute("data-article-link");
    if (openArticle(id)) {
      event.preventDefault();
      window.history.pushState(null, "", articleLink.getAttribute("href") || "#" + id);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeArticle();
  });

  window.addEventListener("hashchange", openArticleFromHash);
  window.addEventListener("popstate", openArticleFromHash);
})();
