const options = ['Demo Credit Card', 'Cash On Delivery', 'Demo PayPal'];
export default function DemoPayment({ value, onChange }) {
  return <div className="mt-8"><h2 className="font-bold">Demo Payment Method</h2><div className="mt-3 grid gap-3 sm:grid-cols-3">{options.map((option) => <button type="button" key={option} onClick={() => onChange(option)} className={`rounded-md border px-4 py-3 text-sm font-semibold ${value === option ? 'border-[#7a4a28] bg-[#f2eadf]' : 'border-[#d8c8b5] bg-white'}`}>{option}</button>)}</div></div>;
}
