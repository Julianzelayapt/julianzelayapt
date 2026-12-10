import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import PaymentModal from './PaymentModal';
import { allPlans, PlanData } from '../data/plans';

type Plan = PlanData;

const PlanCard: React.FC<{ plan: Plan; t: any; index: number; onSelect: (plan: Plan) => void }> = ({ plan, t, index, onSelect }) => (
  <motion.div
    initial={{ opacity: 0, y: 50, scale: 0.95 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ delay: index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    whileHover={{ y: -8, scale: 1.01 }}
    whileTap={{ scale: 0.98 }}
    onClick={() => onSelect(plan)}
    className="relative flex flex-col pt-6 pb-6 px-6 rounded-2xl overflow-hidden group h-[480px] cursor-pointer max-w-sm mx-auto w-full bg-[#0a0a0a]"
  >
    {/* Background Image */}
    <div className="absolute inset-0 z-0">
      <img src={plan.image} alt={t[plan.nameKey]} loading="lazy" className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-105" />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
    </div>

    <div className="flex-grow"></div>

    <div className="relative z-10 flex flex-col justify-end text-white text-left">
      <h3 className="font-bebas text-3xl md:text-4xl leading-[0.9] tracking-wide text-white drop-shadow-md uppercase">
        {t[plan.nameKey]}
      </h3>
      <div className="mt-3">
        <div className="inline-flex items-center gap-2 bg-[#FFE50C] text-black px-5 py-2 rounded-lg font-sans font-bold text-sm md:text-base tracking-tight shadow-md transition-transform duration-300 group-hover:scale-105">
          <span>{t.add_to_cart || "Empieza ahora"}</span>
          <span aria-hidden="true">→</span>
        </div>
      </div>
    </div>
  </motion.div>
);

const PlansSection: React.FC<{ t: any }> = ({ t }) => {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const navigate = useNavigate();

  const gymbroPlans = allPlans.filter(p => p.category === 'gymbro');
  const gymgirlPlans = allPlans.filter(p => p.category === 'gymgirl');

  return (
    <section id="plans" className="py-8 px-6 bg-[var(--ios-bg)] overflow-hidden relative transition-colors duration-500">
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10"
        >
          <h2 className="font-bebas text-4xl sm:text-5xl md:text-7xl text-[var(--ios-text)] mb-4 tracking-tight uppercase leading-none drop-shadow-sm">{t.plans_title}</h2>
        </motion.div>

        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: 0 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="h-px flex-grow bg-[var(--ios-text)]/5"></div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#FFE50C]">{t.gymbro}</h3>
            <div className="h-px flex-grow bg-[var(--ios-text)]/5"></div>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gymbroPlans.map((plan, i) => (
              <PlanCard key={i} plan={plan} t={t} index={i} onSelect={(p) => navigate(`/plan/${p.slug}`)} />
            ))}
          </div>
        </div>

        <div>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: 1 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="h-px flex-grow bg-[var(--ios-text)]/5"></div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#FFE50C]">{t.gymgirl}</h3>
            <div className="h-px flex-grow bg-[var(--ios-text)]/5"></div>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {gymgirlPlans.map((plan, i) => (
              <PlanCard key={i} plan={plan} t={t} index={i} onSelect={(p) => navigate(`/plan/${p.slug}`)} />
            ))}
          </div>
        </div>
      </div>

      <PaymentModal
        isOpen={!!selectedPlan}
        onClose={() => setSelectedPlan(null)}
        planName={selectedPlan ? t[selectedPlan.nameKey] : ''}
        paypalLink={selectedPlan?.link || '#'}
        mpLink={selectedPlan?.mpLink || '#'}
        t={t}
      />
    </section>
  );
};

export default PlansSection;
