const ProductFilter = () => {


    let categories = ["Electronics", "Clothing", "Books", "Home & Kitchen", "Sports & Outdoors", "Beauty & Personal Care", "Toys & Games", "Automotive", "Health & Wellness", "Office Supplies"];
	return (
		<div className="product-filter mb-4 flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800 sm:flex-row sm:items-center sm:justify-between">
			<input
				type="search"
				aria-label="Search products"
				placeholder="Search products..."
				className="w-full min-w-0 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition placeholder:text-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-400 dark:focus:border-blue-400 dark:focus:ring-blue-900 sm:flex-1"
			/>

			<select
				aria-label="Filter by category"
				className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:focus:border-blue-400 dark:focus:ring-blue-900 sm:w-auto"
			>
				<option value="">All Categories</option>
				{categories.map((category) => {
					const value = typeof category === "string" ? category : category.id ?? category.name;
					const label = typeof category === "string" ? category : category.label ?? category.name;

					return (
						<option key={value} value={value}>
							{label}
						</option>
					);
				})}
			</select>
		</div>
	);
};

export default ProductFilter;
