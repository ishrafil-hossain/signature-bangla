"use client"
import { categoryData } from "@/dummy-data/categories";
import CategoryCard from "../cards/category-card";

const CategorySection = () => {
  return (
    <section className="mt-6">
      <div className="container mx-auto lg:py-3 bg-[#f5f6f6]">
        <div className="overflow-x-auto scrollbar-hide">
          <div className="inline-grid grid-flow-col gap-4 auto-cols-[150px] sm:auto-cols-[180px] grid-rows-1 lg:grid-rows-2">
            {categoryData.map((category) => (
              <CategoryCard
                key={category.id}
                imgSrc={category.imgSrc}
                title={category.title}
                itemCount={category.itemCount}
                bgColor={category.bgColor}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
export default CategorySection;

// import { categoryData } from "@/dummy-data/categories";
// import CategoryCard from "../cards/category-card";

// const CategorySection = () => {
//   return (
//     <section className="mt-6 bg-[#f5f6f6]">
//       <div className="container mx-auto flex gap-4 overflow-x-auto scrollbar-none sm:grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
//         {categoryData.map((category) => (
//           <CategoryCard
//             key={category.id}
//             imgSrc={category.imgSrc}
//             title={category.title}
//             itemCount={category.itemCount}
//             bgColor={category.bgColor}
//           />
//         ))}
//       </div>
//     </section>
//   );
// };
// export default CategorySection;
