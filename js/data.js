const PORTFOLIO_DATA = {
  profile: {
    name: "Abdullah Mohamed Abohessien",
    shortName: "Abdullah M. Abohessien",
    role: "Junior Data Analyst & BI Developer",
    location: "Sadat City / Beheira, Egypt",
    email: "abdullaha97617621@gmail.com",
    phone: "01010931066",
    cvUrl: "./assets/docs/Abdullah_Mohamed_Abohessien_CV.pdf",
    summary:
      "Junior Data Analyst and Business Intelligence (BI) developer pursuing a B.Sc. in Artificial Intelligence and Big Data. Experienced in designing SQL Server data warehouses with star schemas, building ETL workflows in Python, and delivering interactive dashboards in Power BI, Tableau, and Looker.",
    links: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/abdullahmohamed9" },
      { label: "GitHub", url: "https://github.com/abdullaha97617621-cmd" },
      { label: "Khamsat", url: "https://khamsat.com/user/abdullahabuhussien99" },
      { label: "Mostaql", url: "https://mostaql.com/u/Abdulla7666" },
      { label: "Nafezly", url: "https://nafezly.com/u/AbdullahAboHussein" },
    ],
  },

  experience: [
    {
      role: "Freelance Data Analyst",
      organization: "Khamsat, Mostaql & Nafezly",
      period: "Aug 2026 – Present",
      badge: "Active",
      stack: ["Power BI", "Tableau", "SQL", "Python"],
      bullets: [
        "Deliver end-to-end data analysis, KPI reporting, and interactive multi-page dashboard solutions for commercial clients.",
        "Translate stakeholder requirements into executive overviews, pricing & market trackers, and client-ready visual deliverables.",
      ],
    },
    {
      role: "Data Analyst Trainee",
      organization: "Digital Egypt Pioneers Initiative (DEPI) & eyouth",
      period: "Jul 2026 – Dec 2026",
      badge: "Cohort ONL5_DAT3_S2",
      stack: ["SQL Server", "Data Cleaning", "Statistical Analysis", "BI Dashboards"],
      bullets: [
        "Completed the intensive Data Analysis track (cohort ONL5_DAT3_S2), applying data cleaning, statistical analysis, and advanced SQL to real-world datasets.",
        "Built interactive dashboards and delivered structured analytical reports across macroeconomic, energy, and retail domains.",
      ],
    },
    {
      role: "Python Programming Intern",
      organization: "Samsung Innovation Campus, Life Makers Foundation",
      period: "Aug 2026 – Oct 2026",
      badge: "Internship",
      stack: ["Python", "OOP", "Algorithms", "Streamlit"],
      bullets: [
        "Developed modular Python applications applying Object-Oriented Programming (OOP) principles and custom searching and sorting algorithms.",
        "Collaborated within a team environment to design and deliver a capstone web application powered by Streamlit.",
      ],
    },
  ],

  projects: [
    {
      id: "horus-export-bi",
      index: "01",
      title: "Horus Export & Commercial BI Suite",
      category: "Power BI",
      filterGroups: ["Power BI"],
      period: "2026",
      tagline: "Multi-currency agricultural export ledger, pricing tracker, and crop seasonality dashboard.",
      tools: ["Power BI", "DAX", "Data Modeling", "Commercial KPIs", "Export Analytics"],
      coverImage: "./assets/projects/horus-cover.jpg",
      gallery: [
        {
          src: "./assets/projects/horus-cover.jpg",
          caption: "Interactive Navigation Hub — Executive Overview, Client Ledger, Markets & Pricing, Product Details",
        },
        {
          src: "./assets/projects/horus-overview.png",
          caption: "Horus Performance Overview — USD/EUR invoicing, 99.75%–100% collection rate, peak vs. off-peak split",
        },
        {
          src: "./assets/projects/horus-markets.png",
          caption: "Markets & Pricing Analysis — 29 active countries, continent volume, waterfall & breakdown tree",
        },
        {
          src: "./assets/projects/horus-products.png",
          caption: "Product & Crop Analysis — Crop seasonality curves, pricing matrix & category-by-continent ledger",
        },
      ],
      metrics: [
        { value: "$10.20M", label: "Total Invoiced (USD Eq.)" },
        { value: "20.95K", label: "Total Export Tons" },
        { value: "871", label: "Shipped Containers" },
        { value: "29", label: "Active Countries" },
      ],
      problem:
        "Commercial export operations across USD and EUR invoices lacked a unified view of receivables collection, freight cost efficiency, and seasonal crop pricing across 29 destination markets.",
      solution:
        "Designed a 4-view Power BI executive suite featuring cross-filtered slicers (Year, Quarter, Month, Client, Category, Continent, Country), dual-currency collection tracking, a Market → Crop → Client revenue decomposition tree, and a crop volume vs. price-per-ton matrix.",
      impact: [
        "Tracked 99.75% USD and 100.00% EUR invoice collection rates against $19.1K outstanding USD balance.",
        "Quantified peak season dominance (17.8K tons Dec–May vs. 3.1K tons off-peak) and Valencia Orange's 71.56% export share.",
        "Surfaced key destination markets led by the Netherlands (5.1K tons / $2.54M) and United Kingdom (4.5K tons / $1.82M).",
      ],
    },
    {
      id: "london-smart-meter",
      index: "02",
      title: "London Smart Meter Energy Analytics",
      category: "Power BI & Python",
      filterGroups: ["Power BI", "Python"],
      period: "Oct 2026 – Dec 2026",
      tagline: "Household electricity consumption analysis across ACORN segments, dynamic tariffs, and weather.",
      tools: ["Power BI", "Python", "Pandas", "Plotly", "Key Influencers"],
      coverImage: "./assets/projects/brightners-home.png",
      gallery: [
        {
          src: "./assets/projects/brightners-home.png",
          caption: "The Brightners — Interactive Home Hub bridging society, climate, and electricity demand",
        },
        {
          src: "./assets/projects/brightners-overview.png",
          caption: "Executive Overview — 5.57K households, 19.61M kWh total load, tariff split & hourly demand curve",
        },
        {
          src: "./assets/projects/brightners-lifestyle.png",
          caption: "Household & Lifestyle Drivers — ACORN socioeconomic groups, work-from-home & property size",
        },
        {
          src: "./assets/projects/brightners-weather.png",
          caption: "Weather & Energy Demand — -0.91 temp-consumption correlation and Key Influencers breakdown",
        },
      ],
      metrics: [
        { value: "19.61M", label: "Total kWh Analyzed" },
        { value: "5.57K", label: "Smart-Meter Households" },
        { value: "-0.91", label: "Temp–Load Correlation" },
        { value: "53.74K", label: "Avg Daily Total kWh" },
      ],
      problem:
        "Utility planners needed clarity on how socioeconomic profiles (ACORN groups), dynamic time-of-use tariffs, and daily weather shifts influence residential electricity load.",
      solution:
        "Processed and explored London smart meter data using Python (Pandas, Plotly) and built an interactive multi-page Power BI Insights Hub covering Executive Overview, ACORN Segments, Household & Lifestyle Drivers, Hourly Load Profiles, and Weather Impact.",
      impact: [
        "Established a strong -0.91 inverse correlation between daily mean temperature (10.8° avg) and electricity demand, peaking in Winter.",
        "Segmented 44.41% Affluent vs. 27.39% Comfortable vs. 27.19% Adversity consumption shares and contrasted Standard (79.82%) vs. Dynamic Time-of-Use (20.18%) tariffs.",
        "Identified evening peak demand windows (18:00–21:00) and high-consumption ACORN-U (4.1K avg kWh) profiles.",
      ],
    },
    {
      id: "global-trends-powerbi",
      index: "03",
      title: "Global Trends Insights: Macro, Health & Energy",
      category: "Power BI",
      filterGroups: ["Power BI"],
      period: "2026",
      tagline: "Multi-domain Power BI suite uniting global GDP, demographics, health drivers, and energy balances.",
      tools: ["Power BI", "DAX", "Key Influencers", "Ribbon & Decomposition Charts"],
      coverImage: "./assets/projects/global-trends-overview.png",
      gallery: [
        {
          src: "./assets/projects/global-trends-overview.png",
          caption: "Global Analysis Overview — $56T GDP distribution treemap, Per Capita rankings & breakdown tree",
        },
        {
          src: "./assets/projects/global-trends-energy.png",
          caption: "Energy & Gas View — 16T electricity production vs 15T consumption & 1.09 self-sufficiency gauge",
        },
        {
          src: "./assets/projects/global-trends-health.png",
          caption: "Health & Demographics — Life expectancy vs GDP, birth/death rates & Key Influencers analysis",
        },
      ],
      metrics: [
        { value: "$56T", label: "Global GDP Tracked" },
        { value: "6.45B", label: "Population Covered" },
        { value: "16T / 15T", label: "Electricity Prod vs Use" },
        { value: "1.09", label: "Self-Sufficiency Rate" },
      ],
      problem:
        "Cross-country development datasets span disparate economic, health, and energy indicators that are difficult to correlate simultaneously across continents and economic tiers.",
      solution:
        "Engineered a unified Power BI report suite (Global Overview, Health & Demographics, Energy & Gas, and Infrastructure & Tech) with synchronized continent/economic-class slicers, Per Capita vs. Total GDP toggles, and AI-backed Key Influencers views.",
      impact: [
        "Benchmarked regional GDP shares (Asia 38.62%, North America 25.51%, Europe 25.6%) alongside 4.79% average GDP growth.",
        "Mapped net gas balances by continent (+65bn Africa, +39bn Asia, -122bn Europe) and electricity self-sufficiency at 1.09.",
        "Quantified life expectancy drivers (68-year global avg) against infant mortality (35) and economic tier disparities.",
      ],
    },
    {
      id: "global-economic-tableau",
      index: "04",
      title: "Global Socio-Economic & Trade Story",
      category: "Tableau",
      filterGroups: ["Tableau"],
      period: "Oct 2026",
      tagline: "Interactive Tableau Story comparing global wealth tiers, trade balances, and debt-inflation risk.",
      tools: ["Tableau", "Tableau Story", "Choropleth Maps", "Statistical Regression"],
      coverImage: "./assets/projects/tableau-socio-economic.png",
      gallery: [
        {
          src: "./assets/projects/tableau-socio-economic.png",
          caption: "Global Socio-Economic Overview — Choropleth GDP map, world tier shares & unemployment rankings",
        },
        {
          src: "./assets/projects/tableau-economic-trade.png",
          caption: "Economic Power & Global Trade — $8.82T exports/imports, investment trendline & risk matrix",
        },
      ],
      metrics: [
        { value: "$55.6T", label: "Total GDP Modeled" },
        { value: "$8,820B", label: "Global Exports Volume" },
        { value: "$1.2B", label: "Net Trade Balance" },
        { value: "3 Tiers", label: "Economic Segmentation" },
      ],
      problem:
        "Macroeconomic analysts needed an executive visual narrative linking GDP concentration, unemployment outliers, trade balances, and sovereign debt-versus-inflation risk across country tiers.",
      solution:
        "Built a multi-dashboard interactive Tableau Story connecting a Global Socio-Economic Overview (choropleth map, tier breakdowns, top GDP & unemployment rankings) to an Economic Power & Trade view via guided navigation actions.",
      impact: [
        "Contrasted GDP concentration across First, Second, and Third World tiers against $10.5K average GDP per capita.",
        "Visualized net trade balances by tier (+$282.7B Second World surplus vs. -$243.6B First World deficit) and investment-to-GDP growth regression.",
        "Plotted an Economic Risk Matrix intersecting public debt (% of GDP) and inflation rate averages to isolate high-risk outliers.",
      ],
    },
    {
      id: "central-superstore-dwh",
      index: "05",
      title: "Central Superstore Sales Data Warehouse",
      category: "SQL & Data Modeling",
      filterGroups: ["SQL & Data Modeling", "Python"],
      period: "Sep 2026",
      tagline: "End-to-end SQL Server star-schema warehouse engineered with Python, SQLAlchemy, and T-SQL.",
      tools: ["SQL Server (SSMS)", "Python", "SQLAlchemy", "pyodbc", "Star Schema", "T-SQL"],
      coverImage: "./assets/projects/superstore-dwh-schema.png",
      gallery: [
        {
          src: "./assets/projects/superstore-dwh-schema.png",
          caption: "SQL Server Management Studio Star Schema — fact_order linked to 5 normalized dimension tables",
        },
      ],
      metrics: [
        { value: "1 Fact", label: "fact_order Grain Table" },
        { value: "5 Dims", label: "Conformed Dimensions" },
        { value: "2 Keys", label: "Role-Playing Date Links" },
        { value: "T-SQL", label: "Views, CTEs & Procs" },
      ],
      problem:
        "Flat transactional retail order spreadsheets create data redundancy, slow aggregation queries, and inconsistent KPI definitions across dates, locations, and shipping modes.",
      solution:
        "Engineered an automated Python ETL pipeline (SQLAlchemy + pyodbc) to extract, normalize, and load retail orders into a SQL Server star schema centered on fact_order with 5 dimension tables (dim_product, dim_customer, dim_location, dim_date, dim_ship_mode) and dual role-playing keys for order and ship dates.",
      impact: [
        "Eliminated update anomalies via surrogate keys (sales_key, product_key, customer_key, location_key, date_key, ship_mode_key).",
        "Implemented calendar intelligence attributes in dim_date (quarter, month_name, week_of_year, is_weekend) for time-series slicing.",
        "Built reusable KPI analytical views and parameterized queries using CTEs, window functions, and stored procedures.",
      ],
    },
    {
      id: "superstore-oop-pipeline",
      index: "06",
      title: "Superstore OOP Analysis Pipeline",
      category: "Python",
      filterGroups: ["Python"],
      period: "Aug 2026",
      tagline: "Object-oriented Python EDA and visualization framework uncovering discount margin erosion.",
      tools: ["Python", "Pandas", "Matplotlib", "OOP", "EDA"],
      coverImage: "./assets/projects/superstore-oop-charts.png",
      gallery: [
        {
          src: "./assets/projects/superstore-oop-charts.png",
          caption: "SuperstoreVisualizer Output — Category sales/profit, Top 10 sub-categories & discount margin cliff",
        },
      ],
      metrics: [
        { value: "2 Classes", label: "Analyzer & Visualizer" },
        { value: "30%+", label: "Loss-Making Discount Cliff" },
        { value: "Top 10", label: "Sub-Category Ranking" },
        { value: ">$800K", label: "Leading Category Sales" },
      ],
      problem:
        "Ad-hoc notebook scripts make retail exploratory analysis hard to reuse across updated sales extracts and obscure the exact discount threshold where promotions destroy profit margin.",
      solution:
        "Architected a modular object-oriented Python framework separated into SuperstoreAnalyzer (data loading, grouping, margin computation) and SuperstoreVisualizer (multi-panel comparative Matplotlib reporting).",
      impact: [
        "Pinpointed the exact pricing threshold: discounts from 0%–20% retain positive margins, while discounts >= 30% drive negative average profit margins down to -1.8 at 80% discount.",
        "Contrasted revenue vs. profitability across Technology (>$800K sales), Furniture (high revenue, compressed profit), and Office Supplies.",
        "Ranked Top 10 sub-categories led by Phones and Chairs (> $320K sales each) to guide merchandising focus.",
      ],
    },
  ],

  skills: [
    {
      number: "01",
      title: "Data Analysis & Visualization",
      items: [
        "Power BI",
        "Tableau",
        "Looker",
        "Microsoft Excel",
        "Streamlit",
        "Exploratory Data Analysis (EDA)",
        "Statistical Analysis",
        "Data Cleaning",
        "KPI Reporting",
      ],
    },
    {
      number: "02",
      title: "Databases & Data Warehousing",
      items: [
        "SQL Server (SSMS)",
        "MySQL",
        "Microsoft Access",
        "Star Schema",
        "Dimensional Modeling",
        "ETL Workflows",
        "Data Modeling",
        "ERD Design",
      ],
    },
    {
      number: "03",
      title: "SQL Engineering",
      items: [
        "Complex Joins",
        "CTEs",
        "Window Functions",
        "Stored Procedures",
        "Analytical Views",
        "Query Optimization",
      ],
    },
    {
      number: "04",
      title: "Programming & Data Science",
      items: [
        "Python",
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Seaborn",
        "Plotly",
        "Scikit-learn",
        "SQLAlchemy",
        "pyodbc",
        "C++",
        "OOP",
        "Data Structures & Algorithms",
      ],
    },
    {
      number: "05",
      title: "Tools & Workflow",
      items: ["Git", "Jupyter Notebook", "VS Code", "PyCharm", "Canva"],
    },
  ],

  education: {
    degree: "Bachelor of Science in Artificial Intelligence and Big Data",
    institution: "Sadat City National University",
    status: "In Progress",
    gpa: "3.0 / 4.0",
    location: "Sadat City, Egypt",
    highlights: [
      "Core focus on Data Warehousing, Big Data Systems, Statistical Analysis, Algorithms, and Applied Machine Learning.",
      "Active competitive programming participant (ECPC 2026) alongside industry-backed DEPI & Samsung tracks.",
    ],
  },

  certifications: [
    {
      title: "Introduction to Looker Skill Badge",
      issuer: "Google Cloud",
      date: "Sep 2026",
      detail: "Cloud BI exploration, LookML fundamentals & governed dashboarding",
    },
    {
      title: "Data Fundamentals",
      issuer: "IBM SkillsBuild",
      date: "Aug 2026",
      detail: "Data lifecycle, analytics foundations & enterprise data workflows",
    },
    {
      title: "General Knowledge of Computer Networks",
      issuer: "Huawei ICT Academy",
      date: "Apr 2026",
      detail: "Verified assessment score: 81 / 100",
    },
    {
      title: "Egyptian Collegiate Programming Contest (ECPC) 2026",
      issuer: "ECPC · Team 4014",
      date: "Aug 2026",
      detail: "Algorithmic problem-solving competitor representing Sadat City National University",
    },
    {
      title: "InnovEgypt Entrepreneurship Workshop",
      issuer: "Creativa Hub Damanhour",
      date: "Jul 2026",
      detail: "Product discovery, business modeling & venture pitching",
    },
  ],
};
