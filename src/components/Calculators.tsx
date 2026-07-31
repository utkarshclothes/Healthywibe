import React, { useState } from 'react';
import { Crown, Calculator, Sparkles, Zap, Flame, Scale, Activity, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { AIAnalysisResult } from '../types';

export const Calculators: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'BMI' | 'TDEE' | 'MACRO' | 'TIMELINE'>('MACRO');

  // Input states
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<number>(30);
  const [weight, setWeight] = useState<number>(82); // in kg
  const [height, setHeight] = useState<number>(178); // in cm
  const [goal, setGoal] = useState<'fat_loss' | 'muscle_gain' | 'recomp'>('fat_loss');
  const [activityLevel, setActivityLevel] = useState<number>(1.55); // 1.2, 1.375, 1.55, 1.725
  const [targetWeight, setTargetWeight] = useState<number>(74); // for timeline

  // AI Loading & Result state
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysisResult | null>(null);

  // Math Calculations
  const heightInMeters = height / 100;
  const bmi = Number((weight / (heightInMeters * heightInMeters)).toFixed(1));
  
  let bmiCategory = 'Normal Weight';
  if (bmi < 18.5) bmiCategory = 'Underweight';
  else if (bmi >= 25 && bmi < 29.9) bmiCategory = 'Overweight';
  else if (bmi >= 30) bmiCategory = 'Obese Class';

  // Mifflin-St Jeor BMR
  const bmr = gender === 'male'
    ? (10 * weight) + (6.25 * height) - (5 * age) + 5
    : (10 * weight) + (6.25 * height) - (5 * age) - 161;

  const tdee = Math.round(bmr * activityLevel);

  let targetCalories = tdee;
  if (goal === 'fat_loss') targetCalories = Math.round(tdee * 0.78); // 22% deficit
  else if (goal === 'muscle_gain') targetCalories = Math.round(tdee * 1.12); // 12% surplus

  // Macros: Protein 2.2g/kg, Fat 25% of cals, Carbs remainder
  const proteinGrams = Math.round(weight * 2.2);
  const proteinCals = proteinGrams * 4;
  const fatCals = Math.round(targetCalories * 0.25);
  const fatGrams = Math.round(fatCals / 9);
  const carbCals = Math.max(0, targetCalories - proteinCals - fatCals);
  const carbGrams = Math.round(carbCals / 4);

  // Timeline estimate (0.75kg fat loss or 0.3kg muscle gain per week)
  const weightDiff = Math.abs(weight - targetWeight);
  const ratePerWeek = goal === 'fat_loss' ? 0.75 : 0.35;
  const estimatedWeeks = Math.max(4, Math.round(weightDiff / ratePerWeek));

  const handleGenerateAIBlueprint = async () => {
    setAiLoading(true);
    try {
      const response = await fetch('/api/ai-coaching', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          gender,
          age,
          weight,
          height,
          goal,
          activityLevel: activityLevel === 1.2 ? 'Sedentary' : activityLevel === 1.55 ? 'Moderate Gym 4x/wk' : 'Heavy Training 6x/wk'
        })
      });
      const data = await response.json();
      if (data.success && data.analysis) {
        setAiAnalysis(data.analysis);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <section id="calculators" className="py-24 relative bg-[#08080A] border-t border-zinc-900 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-amber-500/5 blur-[180px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <Calculator className="w-3.5 h-3.5 text-amber-400" />
            <span>AI METABOLIC CALCULATION ENGINE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-serif text-white tracking-tight">
            ROYAL PHYSIOLOGY <span className="text-gold-gradient">CALCULATORS</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Input your biological metrics below to receive your instant daily caloric, macro, and metabolic blueprint.
          </p>

          {/* Calculator Tabs */}
          <div className="flex flex-wrap justify-center gap-2 pt-6">
            <button
              onClick={() => setActiveTab('MACRO')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'MACRO'
                  ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-black shadow-lg gold-glow-sm'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              Precision Macro Splitter
            </button>

            <button
              onClick={() => setActiveTab('TDEE')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'TDEE'
                  ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-black shadow-lg gold-glow-sm'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              TDEE & Calorie Burn
            </button>

            <button
              onClick={() => setActiveTab('BMI')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'BMI'
                  ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-black shadow-lg gold-glow-sm'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              BMI & Composition
            </button>

            <button
              onClick={() => setActiveTab('TIMELINE')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'TIMELINE'
                  ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-black shadow-lg gold-glow-sm'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              Timeline Estimator
            </button>
          </div>
        </div>

        {/* Main Calculator Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form Inputs */}
          <div className="lg:col-span-6 glass-panel p-6 sm:p-8 rounded-3xl border border-amber-500/20 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">1. BIOLOGICAL PARAMETERS</span>
              <span className="text-xs text-zinc-500">Mifflin-St Jeor Formula</span>
            </div>

            {/* Gender Toggle */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Biological Sex</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setGender('male')}
                  className={`py-3 rounded-xl text-xs font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                    gender === 'male'
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                  }`}
                >
                  Male Athlete
                </button>
                <button
                  type="button"
                  onClick={() => setGender('female')}
                  className={`py-3 rounded-xl text-xs font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                    gender === 'female'
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                  }`}
                >
                  Female Athlete
                </button>
              </div>
            </div>

            {/* Age, Weight, Height Sliders / Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <div className="flex justify-between text-xs font-bold text-zinc-300 mb-1">
                  <span>Age</span>
                  <span className="text-amber-400">{age} yrs</span>
                </div>
                <input
                  type="range"
                  min="18"
                  max="70"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-zinc-300 mb-1">
                  <span>Weight</span>
                  <span className="text-amber-400">{weight} kg</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="150"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-zinc-300 mb-1">
                  <span>Height</span>
                  <span className="text-amber-400">{height} cm</span>
                </div>
                <input
                  type="range"
                  min="140"
                  max="210"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
            </div>

            {/* Goal Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Primary Target Goal</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setGoal('fat_loss')}
                  className={`py-2.5 px-2 rounded-xl text-[11px] font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                    goal === 'fat_loss'
                      ? 'bg-amber-400 text-black border-amber-400 font-extrabold shadow-md'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                  }`}
                >
                  Fat Loss Shred
                </button>
                <button
                  type="button"
                  onClick={() => setGoal('recomp')}
                  className={`py-2.5 px-2 rounded-xl text-[11px] font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                    goal === 'recomp'
                      ? 'bg-amber-400 text-black border-amber-400 font-extrabold shadow-md'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                  }`}
                >
                  Body Recomp
                </button>
                <button
                  type="button"
                  onClick={() => setGoal('muscle_gain')}
                  className={`py-2.5 px-2 rounded-xl text-[11px] font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                    goal === 'muscle_gain'
                      ? 'bg-amber-400 text-black border-amber-400 font-extrabold shadow-md'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                  }`}
                >
                  Muscle Mass
                </button>
              </div>
            </div>

            {/* Target Weight Slider for Timeline */}
            {activeTab === 'TIMELINE' && (
              <div className="space-y-2 p-3 rounded-xl bg-zinc-900/80 border border-zinc-800">
                <div className="flex justify-between text-xs font-bold text-zinc-300">
                  <span>Goal Weight Target</span>
                  <span className="text-amber-400">{targetWeight} kg</span>
                </div>
                <input
                  type="range"
                  min="45"
                  max="130"
                  value={targetWeight}
                  onChange={(e) => setTargetWeight(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
            )}

            {/* Activity Level */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Weekly Activity Multiplier</label>
              <select
                value={activityLevel}
                onChange={(e) => setActivityLevel(Number(e.target.value))}
                className="w-full py-3 px-4 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 font-semibold focus:border-amber-400 focus:outline-none"
              >
                <option value={1.2}>Desk Job / Sedentary (1.2x BMR)</option>
                <option value={1.375}>Light Training 1-3x/week (1.375x BMR)</option>
                <option value={1.55}>Moderate Gym 4-5x/week (1.55x BMR)</option>
                <option value={1.725}>Heavy Athletic Training 6x/week (1.725x BMR)</option>
              </select>
            </div>

            {/* AI Custom Analysis Trigger */}
            <button
              onClick={handleGenerateAIBlueprint}
              disabled={aiLoading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-black font-extrabold text-xs uppercase tracking-wider gold-glow hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {aiLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>MAHRAJA AI Processing Metabolism...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate AI Royal Blueprint Analysis</span>
                </>
              )}
            </button>
          </div>

          {/* Right Column: Dynamic Results Display */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Primary Result Box */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-amber-500/30 gold-glow space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">
                  2. YOUR METABOLIC BREAKDOWN
                </span>
                <span className="px-2.5 py-1 rounded bg-amber-500/10 text-amber-300 text-[10px] font-bold uppercase">
                  Live Calculated
                </span>
              </div>

              {/* Display depending on active Tab */}
              {activeTab === 'MACRO' && (
                <div className="space-y-6">
                  <div className="text-center p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800">
                    <span className="text-xs uppercase text-zinc-400 font-semibold block">Target Daily Intake</span>
                    <span className="text-4xl font-black font-serif text-gold-gradient mt-1 block">
                      {targetCalories} <span className="text-lg font-sans text-amber-300">kCal / day</span>
                    </span>
                    <span className="text-[11px] text-zinc-400 mt-1 block">
                      ({goal === 'fat_loss' ? '22% Fat Shred Deficit' : goal === 'muscle_gain' ? '12% Hypertrophy Surplus' : 'Recomp Maintenance'})
                    </span>
                  </div>

                  {/* Macro Split Cards */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-center">
                      <div className="text-[10px] font-bold text-amber-400 uppercase">Protein</div>
                      <div className="text-xl font-black text-white mt-1">{proteinGrams}g</div>
                      <div className="text-[10px] text-zinc-400 mt-0.5">{proteinCals} kCal</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 text-center">
                      <div className="text-[10px] font-bold text-zinc-400 uppercase">Carbohydrates</div>
                      <div className="text-xl font-black text-white mt-1">{carbGrams}g</div>
                      <div className="text-[10px] text-zinc-400 mt-0.5">{carbCals} kCal</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 text-center">
                      <div className="text-[10px] font-bold text-zinc-400 uppercase">Healthy Fats</div>
                      <div className="text-xl font-black text-white mt-1">{fatGrams}g</div>
                      <div className="text-[10px] text-zinc-400 mt-0.5">{fatCals} kCal</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'TDEE' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 text-center">
                      <div className="text-xs text-zinc-400 font-semibold uppercase">Basal Metabolic Rate (BMR)</div>
                      <div className="text-2xl font-black text-white font-serif mt-1">{Math.round(bmr)} kCal</div>
                      <div className="text-[10px] text-zinc-500">Comatose Burn</div>
                    </div>

                    <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-center">
                      <div className="text-xs text-amber-400 font-bold uppercase">Total Daily Energy (TDEE)</div>
                      <div className="text-2xl font-black text-gold-gradient font-serif mt-1">{tdee} kCal</div>
                      <div className="text-[10px] text-zinc-400">Maintenance Intake</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'BMI' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 text-center">
                    <div className="text-xs text-zinc-400 font-semibold uppercase">Body Mass Index (BMI)</div>
                    <div className="text-3xl font-black text-gold-gradient font-serif mt-1">{bmi}</div>
                    <div className="text-xs text-amber-300 font-bold mt-1 uppercase">{bmiCategory}</div>
                  </div>
                </div>
              )}

              {activeTab === 'TIMELINE' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-center">
                    <div className="text-xs text-amber-400 font-bold uppercase">Target Completion Horizon</div>
                    <div className="text-3xl font-black text-gold-gradient font-serif mt-1">{estimatedWeeks} Weeks</div>
                    <div className="text-xs text-zinc-300 mt-1">To transition from {weight}kg to {targetWeight}kg cleanly</div>
                  </div>
                </div>
              )}

            </div>

            {/* AI Generated Royal Blueprint Card */}
            {aiAnalysis && (
              <div className="p-6 rounded-3xl bg-zinc-950 border border-amber-500/40 space-y-4 shadow-2xl animate-fade-in">
                <div className="flex items-center gap-2">
                  <Crown className="w-5 h-5 text-amber-400" />
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-300">{aiAnalysis.headline}</span>
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed">
                  {aiAnalysis.overview}
                </p>

                <div className="space-y-2 pt-2 border-t border-zinc-800 text-xs">
                  <div className="p-2.5 rounded bg-zinc-900 border border-zinc-800">
                    <strong className="text-amber-400 uppercase text-[10px] block mb-0.5">Calorie & Macro Strategy:</strong>
                    <span className="text-zinc-300">{aiAnalysis.calorieStrategy}</span>
                  </div>

                  <div className="p-2.5 rounded bg-zinc-900 border border-zinc-800">
                    <strong className="text-amber-400 uppercase text-[10px] block mb-0.5">Training Periodization:</strong>
                    <span className="text-zinc-300">{aiAnalysis.trainingStrategy}</span>
                  </div>

                  <div className="p-2.5 rounded bg-zinc-900 border border-zinc-800 italic text-amber-200">
                    "{aiAnalysis.royalAdvice}"
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
