# Radar Signal Analysis Dashboard

A modern, interactive dashboard for visualizing and comparing radar signal classification models. Built with React, TypeScript, Tailwind CSS, and Recharts, this project provides advanced visual analytics for model performance, efficiency, and architecture comparison.

---

## 🚀 Features

- **Beautiful Landing Page:** Modern, animated UI with gradient backgrounds and iconography.
- **Comparative Analysis:** Bar and area charts for top performers, category comparison, and efficiency.
- **Scatter Plot:** Interactive scatter plot showing precision vs. model complexity, with category filtering.
- **Separated Scatter Plot:** Visual separation of models by group for maximum clarity.
- **Responsive Design:** Fully responsive and mobile-friendly.
- **Custom Tooltips & Animations:** Enhanced user experience with detailed tooltips and smooth transitions.

---

## 📊 Visualizations

1. **Comparative Analysis**
   - Top 5 models by precision
   - Category-wise performance
   - Efficiency (precision vs. parameters)
   - Executive summary and recommendations

2. **Scatter Plot: Precision vs. Complexity**
   - Each point is a model
   - Size and color encode performance and category
   - Filter by model type

3. **Separated Scatter Plot**
   - Models grouped and separated for visual clarity
   - Highlights best, most efficient, and balanced models

---

## 🛠️ Tech Stack

- **React** (with Hooks)
- **TypeScript**
- **Tailwind CSS**
- **Recharts** (data visualizations)
- **react-icons** (iconography)

---

## ⚡ Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/wavelet_graphics_experiments.git
   cd radar-signal-analysis
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Start the development server:**
   ```bash
   npm start
   ```
4. **Open in your browser:**
   - [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── ...
├── src/
│   ├── App.tsx
│   ├── Comparative_analysis.tsx
│   ├── scatter_plot_precision_parameters.tsx
│   ├── SeparatedScatterPlot.tsx
│   └── ...
├── tailwind.config.js
├── tsconfig.json
├── package.json
└── README.md
```

---

## 📚 Dataset

- **RadComOta2.45GHz.hdf5**
- 179,739 samples • 7 radar signal classes • 22 model configurations


---

## 📄 License

This project is licensed under the MIT License. 
