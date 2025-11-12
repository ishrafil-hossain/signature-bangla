import { categoryData } from "@/dummy-data/categories";
import CategoryCard from "../cards/CategoryCard";

const CategorySection = () => {
  return (
    <section className="px-4 py-6 bg-[#f5f6f6]">
      <div className="container mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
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
    </section>
  );
};
export default CategorySection;