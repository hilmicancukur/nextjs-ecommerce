import { SkeletonItem } from "@/components/skeleton"
export default function Loading() {
  return (
    <>
      <section>
        <div className="container mx-auto px-3 py-8">
          <SkeletonItem className="w-full h-[400px] md:h-[500px] rounded-2xl" />
        </div>
      </section>
      <section className="mt-6 bg-blue-100">
        <div className="container mx-auto px-3 py-8">
          <SkeletonItem className="w-full h-[36px] rounded-sm mb-8 " />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({length: 6}).map((_,idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-4 flex flex-col"
              >
                <SkeletonItem className="w-full h-[350px] rounded-lg" />
                <div className="flex-1">
                  <SkeletonItem className="w-full h-[56px] rounded-lg mt-3" />
                </div>
                <div className="flex items-end justify-between mt-6">
                  <SkeletonItem className="w-[54px] h-[38px] rounded-lg mt-1" />
                  <SkeletonItem className="inline-flex w-14 h-[28px] rounded-lg mt-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}