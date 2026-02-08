// const steps = [
//   { label: "Crop Plan", active: true },
//   { label: "Budget Check", active: false },
//   { label: "Sell Smart", active: false },
// ];

// export default function FarmStepper() {
//   return (
//     <div className="w-full border-b">
//       <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
//         {steps.map((step, index) => (
//           <div key={step.label} className="flex-1 text-center">
//             <div
//               className={`mx-auto w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
//                 ${step.active ? "bg-green-600 text-white" : "bg-gray-300 text-gray-600"}
//               `}
//             >
//               {index + 1}
//             </div>
//             <p
//               className={`mt-2 text-sm font-medium
//                 ${step.active ? "text-green-700" : "text-gray-400"}
//               `}
//             >
//               {step.label}
//             </p>
//           </div>
//         ))}
//       </div>

//       {/* green underline */}
//       <div className="h-1 bg-green-600" />
//     </div>
//   );
// }

export default function FarmStepper({ activeStep }: { activeStep: number }) {
  const steps = ["Crop Plan", "Budget Check", "Sell Smart"];

  return (
    <div className="border-b">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between">
        {steps.map((step, index) => (
          <div key={step} className="flex-1 text-center">
            <div
              className={`mx-auto w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
                ${
                  index === activeStep
                    ? "bg-green-600 text-white"
                    : "bg-gray-300 text-gray-500"
                }
              `}
            >
              {index + 1}
            </div>
            <p
              className={`mt-2 font-medium
                ${
                  index === activeStep
                    ? "text-green-700"
                    : "text-gray-400"
                }
              `}
            >
              {step}
            </p>
          </div>
        ))}
      </div>

      {/* underline */}
      <div className="h-1 bg-green-600" />
    </div>
  );
}
