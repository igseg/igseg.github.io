window.PAPERS = [
  {
    title: "Parameter Instability in Market-Timing Portfolios",
    status: "working",
    year: 2026,
    jobMarketPaper: true,
    links: {
      "Paper": "files/Segarra_JMP.pdf",
      "Slides": "files/Segarra_slides_JMP.pdf",
      "SSRN": "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7734782",
    },
    topics: ["Return predictability", "Portfolio formation"],
    abstract: "This paper explores whether market-timing portfolios improve with longer estimation windows, using 35 predictors from Goyal et al. (2024). Extending the theoretical framework of Guo and Wachter (2025) to a coefficient that changes, I show that a long window blends old regimes into the estimate, biasing it. The bias lowers the alpha of a forecast-driven portfolio linearly and the out-of-sample *R*² quadratically, while estimation noise lowers only the second. With a constant coefficient this alpha would not decay. Over 1970–2025, it falls from 0.28% a month at five years to 0.08% with all the data, while the *t*-statistic of the coefficient and out-of-sample *R*² rise.",
  },

  {
    title: "What Do Crypto Options Tell Us? Risk Premia Implied by BTC Option Prices",
    status: "working",
    year: 2026,
    coauthors: ["Christina Atanasova", "Terrel Miao", "Frederick Willeboordse"],
    links: { "SSRN": "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6410838" },
    topics: ["Crypto", "Options", "Risk premia"],
  },

  {
    title: "Monotonicity and heteroscedasticity in machine learning models: an application to credit risk",
    status: "published",
    year: 2026,
    coauthors: ["Rubén García-Céspedes", "Manuel Moreno"],
    journal: "Journal of Risk Model Validation",
    details: "21(1), 1–26",
    links: { "Published version": "https://doi.org/10.21314/jrmv.2026.012" },
    topics: ["Machine learning", "Credit risk"],
    abstract: "In recent years, machine learning techniques have become increasingly popular due to their superior predictive performance compared with traditional methods such as logistic regression. However, machine learning models often face two main limitations: the marginal effects of explanatory variables can vary in sign across observations, and the results may be counterintuitive. These issues may challenge the interpretability of the model outcomes. In this paper we use a real-life credit risk data set to quantify these drawbacks and propose and implement several steps to solve them. We build two extreme gradient boosting (XGBoost) models and show that the monotonic XGBoost has similar accuracy to the nonmonotonic one and that it overcomes the two main drawbacks of the machine learning models. Finally, we show that, similarly to classical models, machine learning techniques may show heteroscedastic behavior. Using the real-life data set and the monotonic XGBoost, we identify the observations that can be predicted with higher or lower accuracy. We suggest that testing for the level of monotonicity and the heteroscedasticity of the machine learning models should be a key part of a robust model validation process, ensuring, for example, that the model performance metrics are similar over all the possible segments of the population.",
  },

  {
    title: "Aggregate illiquidity and crypto option returns",
    status: "published",
    year: 2025,
    coauthors: ["Christina Atanasova", "Terrel Miao", "Frederick Willeboordse"],
    journal: "Finance Research Letters",
    details: "85, 108003",
    links: { "Published version": "https://doi.org/10.1016/j.frl.2025.108003" },
    topics: ["Crypto", "Options", "Liquidity"],
    abstract: "We examine how market makers’ inventory imbalances contribute to aggregate illiquidity in the Bitcoin options market. Using high-frequency trade and quote data from Deribit between January 2021 and December 2024, we develop a measure of aggregate gamma inventory (AGI) that reflects the extent of dynamic rebalancing market makers require to manage their exposures. When AGI is negative, market makers trade in the same direction as BTC price momentum, amplifying price pressure and increasing trading costs. Option spreads widen as AGI becomes more negative, consistent with rising costs of maintaining near delta-neutral positions. On average, a one-standard-deviation decrease in AGI is associated with a 0.12% (0.19%) increase in effective spreads for out-of-the-money calls (puts). We estimate a dynamic factor model and show that illiquidity loads significantly on the first latent factor priced in BTC option returns. These findings underscore the role of illiquidity in nascent derivatives markets.",
  },

  {
    title: "Drought, water, and the valuation of hydropower assets",
    status: "published",
    year: 2025,
    coauthors: ["Isabel Figuerola-Ferretti", "Eduardo Schwartz"],
    journal: "Journal of Banking and Finance",
    details: "179, 107520",
    links: { "Published version": "https://doi.org/10.1016/j.jbankfin.2025.107520" },
    topics: ["Energy markets", "Real options", "Climate"],
    abstract: "The increased impact of extreme weather events and droughts has prompted the rapid growth of the water market. This paper develops a real options valuation model for a hydropower plant that incorporates uncertainty in water and electricity prices, water inflows, and drought severity. Using a stochastic optimal control framework, the model is calibrated with monthly data from a reservoir in California. Water inflow and prices are modeled as functions of the California Drought Severity Index. Results highlight strong seasonality and uncertainty in price dynamics and show that revenues from water rights trading are highly sensitive to climate conditions. The model provides a comprehensive understanding into managing and valuing hydropower reservoirs under volatile environmental and market conditions.",
  },

  {
    title: "Electricity markets regulations: The financial impact of the global energy crisis",
    status: "published",
    year: 2024,
    coauthors: ["Christina Atanasova", "Isabel Figuerola-Ferretti"],
    journal: "Journal of International Financial Markets, Institutions & Money",
    details: "93, 102008",
    links: { "Published version": "https://doi.org/10.1016/j.intfin.2024.102008" },
    topics: ["Energy markets", "Regulation"],
    abstract: "Amid the global energy crisis, we examine the impact of electricity market regulations in the European Union (EU). Pursuing an integrated EU electricity market inadvertently heightened the interdependence between gas and electricity prices. The EU energy crisis, triggered by the gas supply shock, amplified power prices and their volatility. These volatility spikes led to substantial margin increases on power futures contracts crucial for mitigating electricity price risks. The increase in margins placed a substantial financial burden on EU power utilities. We document an almost eight-fold surge in required collateral for long positions in front-month EU power futures contracts during the one-year duration of the crisis. Throughout the crisis, EU utilities experienced lower sales and profitability compared to their US counterparts, and a portfolio of EU power utilities significantly underperformed a counterfactual portfolio of US power utilities.",
  },

  {
    title: "Optimal operation of a hydropower plant in a stochastic environment",
    status: "published",
    year: 2024,
    coauthors: ["Isabel Figuerola-Ferretti", "Eduardo Schwartz"],
    journal: "Quantitative Finance",
    details: "24(5), 521–539",
    links: { "Published version": "https://doi.org/10.1080/14697688.2024.2332384" },
    topics: ["Energy markets", "Real options", "Climate"],
    abstract: "Given the currently changing climate conditions it is of primary importance to optimise the management of hydropower resources. This paper proposes a framework in a dynamic setting to determine the water outflow that maximises the value of a water resource for a given reservoir. The model includes two sources of uncertainty, the water inventory determined mainly by the water inflow and the electricity prices. It is implemented under the stochastic optimal control approach and calibrated using monthly data of reservoir characteristics from ResOpsUs. The results indicate that the inventory dynamics are specially important in valuing reservoir resources. The application of optimal management policies guarantees the long-term sustainability of the reservoir. The possible effects of climate change are considered in a sensitivity analysis to changes in the price and water inventory dynamics.",
  },

];
