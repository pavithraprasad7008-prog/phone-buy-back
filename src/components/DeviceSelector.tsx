import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CATEGORIES, BRANDS, DEFAULT_MODELS, DEFAULT_VARIANTS, CONDITIONS } from "../data/devices";
import { Category, Brand, DeviceModel, DeviceVariant, ConditionInfo, DeviceCondition } from "../types";
import { Smartphone, Laptop, Tablet, Monitor, ArrowLeft, ArrowRight, Search, Check, Sparkles, AlertCircle } from "lucide-react";

interface DeviceSelectorProps {
  onQuoteCalculated: (summary: {
    category: Category;
    brand: Brand;
    model: DeviceModel;
    variant: DeviceVariant;
    condition: ConditionInfo;
    basePrice: number;
    estimatedPrice: number;
  }) => void;
}

type SelectionStep = "category" | "brand" | "model" | "variant" | "condition";

export default function DeviceSelector({ onQuoteCalculated }: DeviceSelectorProps) {
  // Wizard States
  const [step, setStep] = useState<SelectionStep>("category");
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [selectedModel, setSelectedModel] = useState<DeviceModel | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<DeviceVariant | null>(null);
  const [selectedCondition, setSelectedCondition] = useState<ConditionInfo | null>(null);

  // Search Filters
  const [searchQuery, setSearchQuery] = useState("");

  // Map Category Icons
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Smartphone":
        return <Smartphone size={24} />;
      case "Laptop":
        return <Laptop size={24} />;
      case "Tablet":
        return <Tablet size={24} />;
      case "Monitor":
        return <Monitor size={24} />;
      default:
        return <Smartphone size={24} />;
    }
  };

  // 1. Filter Brands based on Category
  const filteredBrands = useMemo(() => {
    if (!selectedCategory) return [];
    return BRANDS.filter((b) => b.categoryId === selectedCategory.id);
  }, [selectedCategory]);

  // 2. Filter Models based on Category & Brand
  const filteredModels = useMemo(() => {
    if (!selectedCategory || !selectedBrand) return [];
    const models = DEFAULT_MODELS.filter(
      (m) => m.categoryId === selectedCategory.id && m.brandId === selectedBrand.id
    );

    // Filter by search query if present
    if (searchQuery.trim()) {
      return models.filter((m) =>
        m.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return models;
  }, [selectedCategory, selectedBrand, searchQuery]);

  // 3. Get Variants for Selected Model. Generate fallbacks if no default items exist.
  const modelVariants = useMemo(() => {
    if (!selectedModel) return [];
    const items = DEFAULT_VARIANTS.filter((v) => v.modelId === selectedModel.id);
    if (items.length > 0) return items;

    // Fallback standard capacity sizes dynamically based on category
    if (selectedModel.categoryId === "mobile" || selectedModel.categoryId === "tablet") {
      return [
        { id: `dyn-${selectedModel.id}-128`, modelId: selectedModel.id, name: "128 GB Storage", priceOffset: 0 },
        { id: `dyn-${selectedModel.id}-256`, modelId: selectedModel.id, name: "256 GB Storage", priceOffset: 5000 },
        { id: `dyn-${selectedModel.id}-512`, modelId: selectedModel.id, name: "512 GB Storage", priceOffset: 12000 }
      ];
    } else {
      return [
        { id: `dyn-${selectedModel.id}-8`, modelId: selectedModel.id, name: "8GB RAM / 512GB SSD", priceOffset: 0 },
        { id: `dyn-${selectedModel.id}-16`, modelId: selectedModel.id, name: "16GB RAM / 1TB SSD", priceOffset: 15000 },
        { id: `dyn-${selectedModel.id}-32`, modelId: selectedModel.id, name: "32GB RAM / 2TB SSD", priceOffset: 32000 }
      ];
    }
  }, [selectedModel]);

  // Step Navigations
  const handleSelectCategory = (category: Category) => {
    setSelectedCategory(category);
    // Reset forward selections
    setSelectedBrand(null);
    setSelectedModel(null);
    setSelectedVariant(null);
    setSelectedCondition(null);
    setSearchQuery("");
    setStep("brand");
  };

  const handleSelectBrand = (brand: Brand) => {
    setSelectedBrand(brand);
    setSelectedModel(null);
    setSelectedVariant(null);
    setSelectedCondition(null);
    setSearchQuery("");
    setStep("model");
  };

  const handleSelectModel = (model: DeviceModel) => {
    setSelectedModel(model);
    setSelectedVariant(null);
    setSelectedCondition(null);
    // If the model only has 1 variant, auto-select it and skip to condition, else go to variant
    const variants = DEFAULT_VARIANTS.filter((v) => v.modelId === model.id);
    if (variants.length === 1) {
      setSelectedVariant(variants[0]);
      setStep("condition");
    } else {
      setStep("variant");
    }
  };

  const handleSelectVariant = (variant: DeviceVariant) => {
    setSelectedVariant(variant);
    setSelectedCondition(null);
    setStep("condition");
  };

  const handleSelectCondition = (condition: ConditionInfo) => {
    setSelectedCondition(condition);

    if (selectedCategory && selectedBrand && selectedModel && selectedVariant) {
      // Calculate final estimated price
      const base = selectedModel.basePrice + selectedVariant.priceOffset;
      const calculated = Math.round(base * condition.multiplier);

      onQuoteCalculated({
        category: selectedCategory,
        brand: selectedBrand,
        model: selectedModel,
        variant: selectedVariant,
        condition: condition,
        basePrice: base,
        estimatedPrice: calculated
      });
    }
  };

  const handleBack = () => {
    if (step === "brand") setStep("category");
    else if (step === "model") setStep("brand");
    else if (step === "variant") setStep("model");
    else if (step === "condition") {
      // If auto-selected the only variant, skip back to model selection
      if (selectedModel) {
        const variants = DEFAULT_VARIANTS.filter((v) => v.modelId === selectedModel.id);
        if (variants.length === 1) {
          setStep("model");
        } else {
          setStep("variant");
        }
      } else {
        setStep("variant");
      }
    }
  };

  // Step indicators helper
  const stepsList: { name: string; key: SelectionStep }[] = [
    { name: "Device Category", key: "category" },
    { name: "Brand Name", key: "brand" },
    { name: "Model Type", key: "model" },
    { name: "Specifications", key: "variant" },
    { name: "Diagnostic State", key: "condition" }
  ];

  return (
    <section id="quote-calculator-section" className="py-12 bg-slate-50 border-y border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Progress Stepper Visual indicator */}
        <div className="mb-10 block">
          <div className="flex items-center justify-between max-w-xl mx-auto">
            {stepsList.map((s, index) => {
              const isActive = step === s.key;
              const isPast = stepsList.findIndex((x) => x.key === step) > index;
              return (
                <div key={s.key} className="flex items-center flex-1 last:flex-initial">
                  {/* Step Bubble */}
                  <div className="relative flex flex-col items-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                        isActive
                          ? "bg-blue-600 text-white ring-4 ring-blue-100"
                          : isPast
                          ? "bg-emerald-500 text-white"
                          : "bg-slate-200 text-slate-500"
                      }`}
                    >
                      {isPast ? <Check size={14} /> : index + 1}
                    </div>
                    <span className="hidden md:block absolute -bottom-6 whitespace-nowrap text-[10px] uppercase tracking-wide font-semibold text-slate-400">
                      {s.name}
                    </span>
                  </div>
                  
                  {index < stepsList.length - 1 && (
                    <div
                      className={`h-0.5 w-full mx-2 transition-all duration-300 ${
                        isPast ? "bg-emerald-500" : "bg-slate-200"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
          <div className="h-4" /> {/* spacer for absolute labels */}
        </div>

        {/* Wizard Main Panel */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-xl shadow-slate-100/50">
          
          {/* Back button header (if not on category step) */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 h-10">
            {step !== "category" ? (
              <button
                onClick={handleBack}
                id="btn-selector-back"
                className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-800 text-sm font-semibold transition"
              >
                <ArrowLeft size={16} />
                Back
              </button>
            ) : (
              <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                Step 1 of 5
              </span>
            )}

            {/* Breadcrumb path for selected states */}
            <div className="hidden sm:flex items-center gap-1 text-[11px] font-semibold text-slate-400 uppercase tracking-tight">
              {selectedCategory && (
                <span>{selectedCategory.name}</span>
              )}
              {selectedBrand && (
                <>
                  <span className="mx-1">•</span>
                  <span>{selectedBrand.name}</span>
                </>
              )}
              {selectedModel && (
                <>
                  <span className="mx-1">•</span>
                  <span className="text-slate-500 truncate max-w-[120px]">{selectedModel.name}</span>
                </>
              )}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {/* STEP 1: CATEGORY SELECTION */}
            {step === "category" && (
              <motion.div
                key="category-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center max-w-md mx-auto">
                  <h2 className="text-2xl font-bold text-slate-900">What device are you selling?</h2>
                  <p className="text-slate-500 text-sm mt-1.5">Select a category below to calculate custom market rates.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleSelectCategory(cat)}
                      id={`cat-select-${cat.id}`}
                      className="flex items-start gap-4 p-5 text-left border border-slate-100 hover:border-blue-200 rounded-2xl hover:bg-blue-50/20 active:scale-[0.99] transition-all cursor-pointer group hover:shadow-md"
                    >
                      <div className="bg-blue-50 text-blue-600 group-hover:bg-blue-100 p-3.5 rounded-xl transition-all">
                        {getCategoryIcon(cat.icon)}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-800 mt-0.5 group-hover:text-blue-700 transition">
                          {cat.name}
                        </h3>
                        <p className="text-slate-500 text-xs mt-1 leading-snug">
                          {cat.description}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 2: BRAND SELECTION */}
            {step === "brand" && (
              <motion.div
                key="brand-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center max-w-md mx-auto">
                  <h2 className="text-2xl font-bold text-slate-900">Select Manufacturer Brand</h2>
                  <p className="text-slate-500 text-sm mt-1.5">
                    Choose the brand of your old {selectedCategory?.name.toLowerCase()}.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {filteredBrands.map((brand) => (
                    <button
                      key={brand.id}
                      onClick={() => handleSelectBrand(brand)}
                      id={`brand-select-${brand.id}`}
                      className="p-5 text-center border border-slate-100 hover:border-blue-200 hover:bg-blue-50/20 rounded-2xl active:scale-[0.98] transition cursor-pointer font-bold text-slate-800 group hover:shadow-sm"
                    >
                      <span className="block text-base group-hover:text-blue-700 transition">
                        {brand.name}
                      </span>
                      <span className="block text-[10px] text-slate-400 mt-1 uppercase tracking-wider font-semibold">
                        {selectedCategory?.name}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 3: MODEL SELECTION */}
            {step === "model" && (
              <motion.div
                key="model-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center max-w-md mx-auto">
                  <h2 className="text-2xl font-bold text-slate-900">Which model do you have?</h2>
                  <p className="text-slate-500 text-sm mt-1.5">
                    Found {filteredModels.length} models for {selectedBrand?.name}.
                  </p>
                </div>

                {/* Intelligent Quick Search Bar */}
                <div className="relative max-w-md mx-auto">
                  <span className="absolute inset-y-0 left-3.5 flex items-center text-slate-400">
                    <Search size={16} />
                  </span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Search ${selectedBrand?.name} models (e.g. Ultra, M2)...`}
                    id="model-search-input"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 text-slate-800 rounded-xl text-sm focus:outline-none focus:border-blue-300 focus:bg-white transition"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute inset-y-0 right-3.5 flex items-center text-slate-400 hover:text-slate-600 text-xs font-semibold"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {filteredModels.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {filteredModels.map((model) => (
                      <button
                        key={model.id}
                        onClick={() => handleSelectModel(model)}
                        id={`model-select-${model.id}`}
                        className="flex items-center justify-between p-4 text-left border border-slate-100 hover:border-blue-100 hover:bg-slate-50 rounded-2xl active:scale-[0.99] transition cursor-pointer group"
                      >
                        <div className="space-y-0.5">
                          <h4 className="font-bold text-slate-800 group-hover:text-blue-600 transition truncate max-w-[200px]">
                            {model.name}
                          </h4>
                          <span className="text-[11px] text-slate-400 font-semibold uppercase">
                            Released Year: {model.releasedYear}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-slate-400 uppercase tracking-widest block font-bold">
                            Max Value Up to
                          </span>
                          <span className="text-emerald-600 font-extrabold text-sm">
                            ₹{model.basePrice.toLocaleString("en-IN")}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="text-center p-8 border border-dashed border-slate-200 rounded-2xl space-y-2">
                    <AlertCircle className="mx-auto text-slate-400" size={32} />
                    <p className="text-slate-600 text-sm font-semibold">No models matched your search</p>
                    <p className="text-slate-400 text-xs">Try searching a different keyword or clear the filter.</p>
                  </div>
                )}
              </motion.div>
            )}

            {/* STEP 4: STORAGE/SPEC VARIANT */}
            {step === "variant" && (
              <motion.div
                key="variant-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center max-w-md mx-auto">
                  <h2 className="text-2xl font-bold text-slate-900">Select Specific Storage / RAM</h2>
                  <p className="text-slate-500 text-sm mt-1.5">
                    Variant specifications slightly impact base market value estimates.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {modelVariants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => handleSelectVariant(variant)}
                      id={`variant-select-${variant.id}`}
                      className="flex items-center justify-between p-5 text-left border border-slate-100 hover:border-blue-200 hover:bg-blue-50/20 rounded-2xl active:scale-[0.99] transition cursor-pointer group"
                    >
                      <div>
                        <h4 className="font-extrabold text-slate-800 text-sm group-hover:text-blue-700 transition">
                          {variant.name}
                        </h4>
                        <span className="text-[11px] text-slate-400 font-medium mt-1 block">
                          Base adjustment: {variant.priceOffset > 0 ? `+₹${variant.priceOffset.toLocaleString()}` : "Standard"}
                        </span>
                      </div>
                      <div className="bg-slate-100 group-hover:bg-blue-100 p-1.5 rounded-full text-slate-400 group-hover:text-blue-600 transition">
                        <ArrowRight size={14} />
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 5: CONDITION ASSESSMENT */}
            {step === "condition" && (
              <motion.div
                key="condition-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center max-w-md mx-auto">
                  <h2 className="text-2xl font-bold text-slate-900">Assess Current Condition</h2>
                  <p className="text-slate-500 text-sm mt-1.5">
                    Honest appraisal ensures dynamic rate locking during verification.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  {CONDITIONS.map((cond) => {
                    // Quick simulation rate
                    const modelPrice = selectedModel ? selectedModel.basePrice : 50000;
                    const offsetPrice = selectedVariant ? selectedVariant.priceOffset : 0;
                    const estimatedPrice = Math.round((modelPrice + offsetPrice) * cond.multiplier);

                    return (
                      <button
                        key={cond.type}
                        onClick={() => handleSelectCondition(cond)}
                        id={`condition-select-${cond.type}`}
                        className="w-full flex flex-col sm:flex-row sm:items-center justify-between p-5 text-left border border-slate-100 hover:border-blue-200 hover:bg-slate-50 rounded-2xl active:scale-[0.99] transition-all cursor-pointer group hover:shadow-xs gap-4"
                      >
                        <div className="space-y-1 sm:max-w-xl">
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-slate-800 text-sm group-hover:text-blue-700 transition">
                              {cond.name}
                            </span>
                            <span className="text-[10px] bg-slate-100 group-hover:bg-blue-100 text-slate-600 group-hover:text-blue-700 font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                              Multi: {Math.round(cond.multiplier * 100)}%
                            </span>
                          </div>
                          <p className="text-slate-500 text-xs leading-relaxed max-w-lg">
                            {cond.description}
                          </p>
                        </div>
                        <div className="text-left sm:text-right shrink-0 sm:border-l sm:border-slate-100 sm:pl-4">
                          <span className="text-[9px] text-slate-400 uppercase font-bold block">
                            Our appraisal rate
                          </span>
                          <span className="text-emerald-600 font-extrabold text-base sm:text-lg">
                            ₹{estimatedPrice.toLocaleString("en-IN")}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
