import {
  Wallet,
  IndianRupee,
  PiggyBank,
  Star
} from "lucide-react";

export default function Analytics({

  analytics = {
    budget: 0,
    spent: 0,
    saved: 0,
    avgRating: 0,
    totalProducts: 0,
    budgetUtilization: 0,
    minimumRequiredBudget: 0,
    extraBudgetNeeded: 0
  }

}) {

  return (

    <div className="p-6">

      <h1 className="text-3xl font-bold text-white mb-8">
        Analytics Dashboard
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">

        <div className="bg-slate-900 rounded-2xl p-5 border border-cyan-500/20">
          <div className="flex items-center justify-between">
            <h3 className="text-gray-400">
              Budget
            </h3>

            <Wallet className="text-cyan-400" />
          </div>

          <p className="text-3xl font-bold text-white mt-3">
            ₹{analytics.budget}
          </p>
        </div>

        <div className="bg-slate-900 rounded-2xl p-5 border border-green-500/20">
          <div className="flex items-center justify-between">
            <h3 className="text-gray-400">
              Spent
            </h3>

            <IndianRupee className="text-green-400" />
          </div>

          <p className="text-3xl font-bold text-white mt-3">
            ₹{analytics.spent}
          </p>
        </div>

        <div className="bg-slate-900 rounded-2xl p-5 border border-yellow-500/20">
          <div className="flex items-center justify-between">
            <h3 className="text-gray-400">
              Saved
            </h3>

            <PiggyBank className="text-yellow-400" />
          </div>

          <p className="text-3xl font-bold text-white mt-3">
            ₹{analytics.saved}
          </p>
        </div>

        <div className="bg-slate-900 rounded-2xl p-5 border border-purple-500/20">
          <div className="flex items-center justify-between">
            <h3 className="text-gray-400">
              Avg Rating
            </h3>

            <Star className="text-purple-400" />
          </div>

          <p className="text-3xl font-bold text-white mt-3">
            {analytics.avgRating?.toFixed(2)}
          </p>
        </div>

      </div>

      {/* Budget Utilization */}

      <div className="mt-8 bg-slate-900 rounded-2xl p-6">

        <div className="flex justify-between mb-3">

          <span className="text-gray-400">
            Budget Utilization
          </span>

          <span className="text-cyan-400">
            {analytics.budgetUtilization?.toFixed(1)}%
          </span>

        </div>

        <div className="w-full bg-slate-700 rounded-full h-3">

          <div
            className="bg-cyan-500 h-3 rounded-full"
            style={{
              width:
                `${analytics.budgetUtilization}%`
            }}
          />

        </div>

      </div>

      {/* Extra Insights */}

      <div className="grid md:grid-cols-3 gap-5 mt-8">

        <div className="bg-slate-900 rounded-2xl p-5">
          <h3 className="text-gray-400">
            Products Selected
          </h3>

          <p className="text-2xl font-bold text-white mt-2">
            {analytics.totalProducts}
          </p>
        </div>

        <div className="bg-slate-900 rounded-2xl p-5">
          <h3 className="text-gray-400">
            Minimum Required Budget
          </h3>

          <p className="text-2xl font-bold text-white mt-2">
            ₹{analytics.minimumRequiredBudget}
          </p>
        </div>

        <div className="bg-slate-900 rounded-2xl p-5">
          <h3 className="text-gray-400">
            Extra Budget Needed
          </h3>

          <p className="text-2xl font-bold text-red-400 mt-2">
            ₹{analytics.extraBudgetNeeded}
          </p>
        </div>

      </div>

    </div>
  );
}