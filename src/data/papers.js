// Papers, newest first. `title` and `abstract` may contain <b> for matrix notation.
// `me` is how your name appears in author lists, so it can be highlighted.
export const me = "Thomas G. Wildeboer";

export const papers = [
  {
    title:
      "A multivariate comparison of phenotypic and genetic covariance matrices: when <b>P</b> can be used for making evolutionary predictions",
    authors: ["Thomas G. Wildeboer", "Alexander MacKenzie", "Jacqueline L. Sztepanacz"],
    journal: "Evolution",
    year: 2026,
    volume: 80,
    issue: 12,
    pages: "2547–2565",
    doi: "10.1093/evolut/qpag172",
    status: "published",
    abstract:
      "Accurate predictions of evolutionary response are required to determine whether populations can adapt to rapidly changing environments or will go extinct. The multivariate breeder’s equation enables these predictions using the genetic variance and covariance between traits (<b>G</b>) and selection. However, estimating <b>G</b> requires known relatedness among individuals and large sample sizes. Phenotypic correlations (<b>P</b>) are easier to estimate, and past studies have argued they can be used as a proxy, known as Cheverud’s conjecture. However, these studies rarely capture multivariate patterns of variation important for predicting the rate and direction of evolution. Here, we simulate data varying heritability, sample size, pleiotropy, and the alignment of genetic and environmental effects on phenotypes, and determine the similarity of <b>G</b> and <b>P</b> with multivariate matrix comparisons. We find that the extent of pleiotropy and the relationship between genetic and environmental effects are important determinants of the similarity between <b>G</b> and <b>P</b>. While we show that <b>G</b> can better predict evolutionary response when sample sizes are small, or under the limited conditions of weak pleiotropy, congruent genetic and environmental effects, and access to accurate heritability estimates, quantitative genetic studies remain crucial for good evolutionary predictions that cannot be bypassed by using <b>P</b>.",
    bibtex: `@article{wildeboer2026multivariate,
  title   = {A multivariate comparison of phenotypic and genetic covariance matrices: when {P} can be used for making evolutionary predictions},
  author  = {Wildeboer, Thomas G. and MacKenzie, Alexander and Sztepanacz, Jacqueline L.},
  journal = {Evolution},
  volume  = {80},
  number  = {12},
  pages   = {2547--2565},
  year    = {2026},
  doi     = {10.1093/evolut/qpag172}
}`,
  },
];
