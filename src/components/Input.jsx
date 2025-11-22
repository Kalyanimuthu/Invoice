export default function Input({ label, value, onChange, type = "text", placeholder }) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block mb-1 text-sm font-semibold text-gray-700">
          {label}
        </label>
      )}

      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
      />
    </div>
  );
}
