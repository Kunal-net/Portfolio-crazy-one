# Project Audit — Evidence-Based Review of Kunal's Four GitHub Projects

> **Phase 01 Deliverable** | GitHub Profile Audited: `https://github.com/Kunal-net` | Verification Date: 2026-12-06

All findings below are derived strictly from live inspection of the repository trees, documentation, source code, and executed Jupyter notebook outputs on GitHub. Fixed order is preserved throughout.

---

## Summary Matrix

| # | Portfolio Title | GitHub Repository | Primary Stack (Verified) | Repo Status | Verification Caveats |
|---|---|---|---|---|---|
| **01** | **Axiom Intelligence** | [Kunal-net/Axiom](https://github.com/Kunal-net/Axiom) | Python, FastAPI, React 19, TypeScript, Vite, Tailwind v4, PostgreSQL 16 / SQLite, Multi-LLM (`groq` default `llama-3.3-70b-versatile`, Gemini, OpenAI, Anthropic) | **Full-stack multi-module system implemented** (3-member team project; Phases 1–6 checked off in `TASKS.md`) | `README.md` lags behind `TASKS.md` (README still labels `ai/` "Scaffolded & Ready" despite full `ai/` implementation present in repo). |
| **02** | **House Price Prediction** | [Kunal-net/House-price-prediction-project](https://github.com/Kunal-net/House-price-prediction-project) | Python, Jupyter Notebook, Pandas, NumPy, Matplotlib, Seaborn, SciPy, Scikit-learn (`LinearRegression`, `StandardScaler`) | **Completed exploratory ML notebook** (`61` cells, executed outputs) | Target `price` was standardized before `train_test_split`, so reported `MAE` (`0.2348`) and `RMSE` (`0.4027`) are in standardized units; `R² = 0.6318`. |
| **03** | **Placement Status Predictor** | [Kunal-net/Placement-status-predictor](https://github.com/Kunal-net/Placement-status-predictor) | Python, Jupyter Notebook, Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn (`LogisticRegression`, `SVC`, `DecisionTreeClassifier`, `KNeighborsClassifier`, `GaussianNB`) | **Completed multi-model classification notebook** (`36` cells, executed outputs) | `StandardScaler` fit on full `X` prior to `train_test_split` (`test_size=0.33`, no `random_state`); synthetic-style Kaggle 10k dataset leads `DecisionTreeClassifier` to `1.0000` accuracy/F1. |
| **04** | **Movie Recommendation System** | [Kunal-net/Movie-recommendation](https://github.com/Kunal-net/Movie-recommendation) | Declared in README: TF-IDF, Cosine Similarity, Content-Based Filtering | **Stub / Unimplemented repository** (contains **only** `README.md` and `LICENSE`) | **Zero source code, notebooks, datasets, or metrics exist in the repo.** Portfolio copy must NOT claim implemented pipelines or metrics unless code is pushed. |

---

## 01. Axiom Intelligence

- **Repository:** `https://github.com/Kunal-net/Axiom` (default branch: `master`, last pushed: `2026-11-12`)
- **Problem Statement:** Freelancers, boutique creative agencies, and independent software engineers frequently sign commercial agreements containing hidden liability traps—such as uncapped indemnities, broad pre-existing IP expropriation, unilateral non-competes, and delayed payment clauses—without affordable legal review.
- **Project Objective:** Provide an intelligent contract analysis, risk detection, document comparison, and template transformation platform that highlights risky provisions in plain English and suggests balanced counter-proposals.
- **Main Functionality (Verified in Source):**
  - **Contract Upload & Extraction:** Multipart PDF (`.pdf` via `pypdf`) and Word (`.docx` via `python-docx`) upload up to 25 MB, with MIME validation, SHA-256 checksums, and opaque private storage (`local` or `supabase` backend).
  - **Multi-Stage AI Clause Analysis (`ai/`):** Segments contracts with page/section anchor preservation, screens for adversarial prompt-injection patterns, runs LLM analysis across clauses with sensitivity calibration (`standard`, `strict`, `relaxed`), grounds every quoted excerpt back to source text (`ai/validator.py`), scores risk (`high`, `medium`, `low`, `info`), and generates plain-English explanations plus balanced redline revisions.
  - **Cross-Document Comparison (`ai/comparator.py`):** Diffs original agreements against counter-proposals to surface added liability caps, modified terms, stricken non-competes, and contractual conflicts.
  - **Template Transformation Engine (`backend/app/services/transformation_*` & `template_service.py`):** Maps uploaded contracts/clauses against standard templates with structural preservation notices.
  - **8-Screen React Application (`frontend/src/pages/`):** Landing (`#/landing`), Dashboard (`#/dashboard`), Analyze (`#/analyze`), 3-Column Results (`#/results`), Printable Executive Report (`#/report`), Side-by-Side Compare (`#/compare`), Searchable History (`#/history`), Settings (`#/settings`), Templates (`TemplatesPage.tsx`), and Sign-In (`SignInPage.tsx`). Supports toggling between live backend API and mock fixtures (`VITE_USE_MOCK_DATA`).
- **Technical Architecture:**
  - 3-tier modular monorepo organized across 3 team domains (`frontend/` Member 1, `backend/` Member 2, `ai/` Member 3) + shared `docs/` and `scripts/verify.sh`.
  - Backend exposes RESTful `/api/v1/*` endpoints (`auth`, `documents`, `templates`, `transformations`, `user`, `health`) with JWT + Argon2id auth, CSRF & security headers middleware, rate limiting, Request-ID tracing, and SQLAlchemy 2.0 + Alembic migrations.
- **Languages:** Python (3.11+ runtime), TypeScript (`~6.0.3`), SQL.
- **Frameworks & Libraries:**
  - *Backend:* FastAPI (`>=0.115.0`), Starlette, Uvicorn, SQLAlchemy 2.0, Alembic, Pydantic v2, `pydantic-settings`, `psycopg`, `pyjwt`, `argon2-cffi`, `pypdf`, `python-docx`, `httpx`, `redis`, `pytest`.
  - *Frontend:* React `19.3.1`, Vite `8.3.4`, Tailwind CSS `^4.3.3`, `motion` (`^14.5.0`), `lucide-react`, `clsx`, `tailwind-merge`, `oxlint`, `vitest`.
- **AI / ML Providers & Techniques:**
  - Provider adapter layer (`ai/providers/`) supporting **Groq** (default `llama-3.3-70b-versatile`), **Google Gemini**, **OpenAI**, **Anthropic**, plus deterministic `mock` / `rule_benchmark` fallback.
  - Bounded chunking with overlap, evidence-grounding validation, rule-based risk rubric (`ai/scorer.py`), prompt-injection detection (`detect_adversarial_patterns`).
- **Dataset & Preprocessing:** Includes 7 test `.docx` benchmark contracts in `sample_contracts/` (e.g., `Contract_A_High_Risk_Services_Agreement.docx`, `Contract_B_Balanced_Services_Agreement.docx`, `Contract_C_Conflicting_Clauses.docx`, `Contract_D1`/`D2`, `Contract_E_Long_Document_Chunking_Test.docx`) plus `Axiom_Expected_Results_and_Test_Guide.docx`. Text normalized with `--- PAGE X ---` markers.
- **Evaluation & Verification Results (Reported in `TASKS.md`):**
  - Phase 6 `TASKS.md` records `./scripts/verify.sh` passing: Oxlint `0` errors, Vitest `25/25`, clean Vite build, Pytest `198 passed, 2 skipped, 0 failures`, `pip-audit` `0` vulnerabilities, and staging runtime verification `15/15` passed. *(Note: `README.md` still shows earlier snapshot numbers `9/9` Vitest / `20` Pytest.)*
- **Important Implementation Details:**
  - **Team Project Context:** `CONTEXT.md` / `TASKS.md` explicitly document a 3-member team structure (`Member 1: Frontend`, `Member 2: Backend`, `Member 3: AI/ML`). When presenting on Kunal's portfolio, avoid falsely claiming solo authorship of every layer unless verified.
  - **Mock vs Live Toggle:** Frontend supports `VITE_USE_MOCK_DATA` for demo resilience, and backend supports SQLite fallback or PostgreSQL 16 + Supabase private storage.
- **Visual Material Available:** `Axiom/README.md` links a demo video (`https://github.com/user-attachments/assets/9c72c5dc-895a-40a2-a9c8-60a222a07465`); no static PNG screenshots exist in the portfolio workspace yet.
- **Current Status:**
  - *Implemented:* Full frontend (10 page files), FastAPI backend, Alembic migrations, Supabase/local storage layer, multi-provider AI pipeline (`ai/`), template transformation engine, CI verification scripts, Dockerfiles.
  - *Planned / Remaining (`TASKS.md`):* Final demo presentation & documentation handover (`[ ]`), plus reconciling stale `README.md` notes.
- **Portfolio-Ready Description (Concise, for Approved Mockup Slot `01`):**
  - *Tagline matching mockup:* `AI-powered contract analysis and document intelligence.`
  - *Detail-view summary:* Full-stack contract intelligence platform built with FastAPI, React, TypeScript, and PostgreSQL, featuring a multi-provider LLM clause analysis pipeline with source-text grounding, risk scoring, redline recommendations, and side-by-side agreement comparison.

---

## 02. House Price Prediction

- **Repository:** `https://github.com/Kunal-net/House-price-prediction-project` (default branch: `main`, last pushed: `2026-06-10`)
- **Problem Statement:** Estimate residential property sale prices from structural housing attributes and geographic city indicators.
- **Project Objective:** Clean and preprocess a real-world residential housing dataset, select statistically significant features, and train a regression model to predict house prices.
- **Main Functionality:** Exploratory data analysis (scatter, bar, and box plots), temporal feature age transformation, categorical encoding, Chi-square feature selection, feature standardization, and Ordinary Least Squares regression modeling with error evaluation.
- **Technical Architecture:** Single-file analytical workflow in `House price prediction.ipynb` (61 cells) reading local `data.csv`.
- **Languages & Libraries:** Python; `pandas`, `numpy`, `matplotlib`, `seaborn`, `scipy.stats` (`chi2_contingency`), `scikit-learn` (`StandardScaler`, `LinearRegression`, `train_test_split`, `r2_score`, `mean_absolute_error`, `mean_squared_error`).
- **ML Algorithm:** Multiple Linear Regression (`sklearn.linear_model.LinearRegression`).
- **Dataset & Preprocessing:**
  - **Dataset (`data.csv`):** `4,600` property records across `18` columns (`date`, `price`, `bedrooms`, `bathrooms`, `sqft_living`, `sqft_lot`, `floors`, `waterfront`, `view`, `condition`, `sqft_above`, `sqft_basement`, `yr_built`, `yr_renovated`, `street`, `city`, `statezip`, `country`). Geography: Washington State / King County area (`Seattle`: 1,573 rows, `Renton`: 293, `Bellevue`: 286, etc.; `country = USA` for all 4,600 rows). Price range: `$0` min, `$551,963` mean, `$460,943.50` median, `$26,590,000` max; zero missing values.
  - **Preprocessing:**
    - Dropped `country` (constant), `date`, `street`, and `statezip`.
    - Converted `yr_built` to property age (`2026 - yr_built`) and `yr_renovated` to years since renovation (`0` if unrenovated, else `2026 - yr_renovated`).
    - One-hot encoded `city` (`pd.get_dummies(..., drop_first=True)`) and cast columns with `.astype(int)`.
    - Quartile-binned `price` (`pd.qcut(df['price'], q=4, labels=False)`) to run **Chi-square contingency tests (`alpha = 0.05`)** across 43 `city_*` dummies and `waterfront`, retaining 31 significant cities + `waterfront` + 10 numeric/housing features (`42` predictors total; `yr_built` and `yr_renovated` omitted from `keep_features`).
    - Applied `StandardScaler` to two variants (`df_final` scaling 7 columns including `price`; `df_final_scaled` scaling 11 columns including `price`), then split `train_test_split(..., test_size=0.33, random_state=23)`.
- **Model Evaluation Metrics & Results (Directly Observed in Cells 54 & 59):**
  - **Model 1 (`df_final`) & Model 2 (`df_final_scaled`)** both achieved identical metrics (expected since OLS is invariant to linear feature scaling):
    - **R² Score:** `0.6317548334493579` (`~0.632`)
    - **MAE (standardized `price` units):** `0.23477`
    - **RMSE (standardized `price` units):** `0.40272`
- **Important Implementation Details / Methodological Notes:**
  - `StandardScaler` was fitted on `price` and numeric features across the full dataframe before `train_test_split`; hence `MAE`/`RMSE` are in standard-deviation units rather than USD.
  - Cell 32 references `df_scaled` before Cell 36 defines `df_scaled = df.copy()` (artifact of out-of-order notebook execution).
- **Repository Structure:** `House price prediction.ipynb` (201 KB), `data.csv` (527 KB), `README.md` (95 B).
- **Screenshots / Visual Material:** Notebook contains 3 embedded base64 `matplotlib`/`seaborn` plot outputs (`sqft_living` scatter, `view` vs `price` barplot, `price` by `city` boxplot). No web UI screenshots.
- **Current Status:** Completed exploratory ML notebook (`Implemented`). No web app, API, or deployment wrapper (`Unimplemented / Not planned in repo`).
- **Portfolio-Ready Description (Concise, for Approved Mockup Slot `02`):**
  - *Tagline matching mockup:* `Predicts real estate prices using regression models.`
  - *Detail-view summary:* End-to-end regression pipeline trained on 4,600 residential property records using Pandas, Chi-square feature selection across city indicators, StandardScaler preprocessing, and Scikit-learn Linear Regression (`R² = 0.632`).

---

## 03. Placement Status Predictor

- **Repository:** `https://github.com/Kunal-net/Placement-status-predictor` (default branch: `main`, last pushed: `2026-06-11`)
- **Problem Statement:** Predict whether a student will be placed (`Placed` vs `Not Placed`) from academic performance and daily lifestyle indicators.
- **Project Objective:** Perform exploratory visualization, preprocess student records, and benchmark five supervised classification algorithms using Accuracy, F1 score, and 5-fold cross-validation.
- **Main Functionality:** EDA visualizations (barplot, countplot, correlation heatmap, exam score histogram with KDE, per-feature boxplots, and pairplot), target encoding, feature scaling, multi-model training/evaluation, correlation ranking, and 5-fold F1 cross-validation.
- **Technical Architecture:** Single-file analytical notebook `Classification (1).ipynb` (36 cells) reading local `student_dataset_10000_rows.csv`.
- **Languages & Libraries:** Python; `pandas`, `numpy`, `matplotlib`, `seaborn`, `scikit-learn`.
- **ML Algorithms Benchmarked (5 Classifiers):**
  1. `LogisticRegression`
  2. `SVC` (Support Vector Classifier)
  3. `DecisionTreeClassifier`
  4. `KNeighborsClassifier` (KNN)
  5. `GaussianNB` (Gaussian Naive Bayes)
- **Dataset & Preprocessing:**
  - **Dataset (`student_dataset_10000_rows.csv`):** `10,000` rows, `8` columns (`study_hours`, `attendance`, `sleep_hours`, `internet_usage`, `assignments_completed`, `previous_score`, `exam_score`, `placement_status`), zero nulls, zero duplicates dropped. Class distribution: `Placed` = `8,356` (83.56%), `Not Placed` = `1,644` (16.44%).
  - **Preprocessing:** Mapped `placement_status` (`Placed: 0`, `Not Placed: 1`); standardized all 7 numeric features via `StandardScaler`; split `train_test_split(X, y, test_size=0.33)` (no `random_state` fixed).
  - **Feature Correlations with `placement_status`:** Strongest predictor is `exam_score` (`-0.7924`), followed by `study_hours` (`-0.4009`), `assignments_completed` (`-0.2801`), `previous_score` (`-0.2327`), `attendance` (`-0.1767`), `sleep_hours` (`-0.1106`), `internet_usage` (`+0.1102`).
- **Model Evaluation Metrics & Results (Directly Observed in Cells 31 & 33):**

| Model | Test Accuracy (33% holdout) | Test F1 Score | 5-Fold CV Mean F1 (`cross_val_score`) |
|---|---|---|---|
| **Decision Tree** | `1.0000` | `1.0000` | `1.0000` |
| **Logistic Regression** | `0.9970` | `0.9911` | `0.9915` |
| **SVM (`SVC`)** | `0.9918` | `0.9759` | `0.9775` |
| **KNN** | `0.9703` | `0.9107` | `0.9063` |
| **Gaussian Naive Bayes** | `0.9670` | `0.9100` | `0.9062` |

- **Important Implementation Details / Methodological Notes:**
  - `StandardScaler.fit_transform` was applied on the full feature matrix `X` before `train_test_split` and `cross_val_score` (minor data-leakage caveat).
  - Perfect `1.0000` Decision Tree performance reflects clean threshold rules inherent to the synthetic Kaggle 10k student dataset rather than real-world campus recruitment noise.
- **Repository Structure:** `Classification (1).ipynb` (2.55 MB due to embedded plots), `student_dataset_10000_rows.csv` (285 KB), `README.md` (325 B).
- **Screenshots / Visual Material:** Notebook contains 10+ embedded `matplotlib`/`seaborn` plot outputs (heatmap, pairplot, KDE histogram, boxplots). No web UI screenshots.
- **Current Status:** Completed ML benchmarking notebook (`Implemented`). No web frontend or API (`Unimplemented`).
- **Portfolio-Ready Description (Concise, for Approved Mockup Slot `03`):**
  - *Tagline matching mockup:* `Classifies student placement status using machine learning.`
  - *Detail-view summary:* Supervised classification study across 10,000 student records comparing Logistic Regression, SVC, Decision Tree, KNN, and Gaussian Naive Bayes with StandardScaler preprocessing and 5-fold F1 cross-validation.

---

## 04. Movie Recommendation System

- **Repository:** `https://github.com/Kunal-net/Movie-recommendation` (default branch: `main`, last pushed: `2026-08-11`)
- **Problem Statement (from `README.md` & `docs/content.md`):** Help users discover movies similar to titles they enjoy by comparing textual movie attributes.
- **Project Objective (from `README.md` & `docs/content.md`):** Build a content-based movie recommendation system using TF-IDF vectorization and cosine similarity.
- **CRITICAL REPOSITORY AUDIT FINDING:**
  - **Verified Repository Contents:** The repository contains **only two files**:
    1. `README.md` (101 bytes: `# Movie-recommendation\nContent-based movie recommendation system using TF-IDF and cosine similarity.`)
    2. `LICENSE` (1,066 bytes)
  - **Branches:** Only `main`.
  - **Implemented Code / Notebooks / Datasets / Metrics:** **NONE.** No `.py` scripts, `.ipynb` notebooks, `requirements.txt`, datasets (e.g., TMDB/MovieLens), screenshots, or evaluation metrics exist in the GitHub repository.
- **Distinction Between Planned/Documented vs Implemented:**
  - *Documented Intent (`README.md` & `docs/content.md`):* Content-based filtering using TF-IDF and Cosine Similarity.
  - *Actually Implemented in Public GitHub Repo:* Placeholder repository (`README.md` + `LICENSE` only).
- **Portfolio Rules Compliance (`rules.md` §6 & `docs/content.md` §6):**
  - Do **NOT** invent datasets, accuracy scores, recommendation latency, UI screenshots, or implemented feature claims for this project.
  - On the main homepage (`approved-portfolio.png`), the existing approved tagline (`"Content-based recommendation using TF-IDF and cosine similarity."`) and tags (`TF-IDF`, `Cosine Similarity`, `NLP`) match the repository's `README.md` scope; however, if detailed project pages/modals are built, either Kunal must push the actual notebook/code to GitHub before launch or the detail view must state clearly that the repository is currently a foundational README/specification stub.
- **Portfolio-Ready Description (Concise, for Approved Mockup Slot `04`):**
  - *Tagline matching mockup:* `Content-based recommendation using TF-IDF and cosine similarity.`
  - *Detail-view summary (strictly accurate to repo):* Content-based recommendation system concept designed around TF-IDF text feature extraction and cosine similarity scoring *(repository currently houses project specification and license; source notebook pending upload)*.
