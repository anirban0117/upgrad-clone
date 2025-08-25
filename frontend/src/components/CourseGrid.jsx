import { courses } from '../data/courses.js'

function Card({course}){
  return (
    <article className="rounded-2xl border p-5 hover:shadow-soft transition">
      <div className="text-xs inline-flex px-2 py-1 bg-gray-100 rounded-full">{course.tag}</div>
      <h3 className="mt-3 font-bold text-lg">{course.title}</h3>
      <p className="mt-2 text-sm text-gray-600">Duration: {course.duration}</p>
      <p className="mt-1 text-sm">⭐ {course.rating}</p>
      <button className="mt-4 w-full px-4 py-2 rounded-xl bg-brand text-white hover:bg-brand-dark">View details</button>
    </article>
  )
}

export default function CourseGrid(){
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map(c => <Card key={c.id} course={c} />)}
    </div>
  )
}
