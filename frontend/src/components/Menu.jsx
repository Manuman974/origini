import menu from '../data/menu.json';

export default function Menu() {
  return (
    <div className="grid md:grid-cols-3 gap-10">
      {menu.map((section) => (
        <div key={section.category}>
          <h3 className="text-xl font-semibold text-pomodoro mb-2">{section.category}</h3>
          <ul className="space-y-1 text-olive/80 text-sm">
            {section.items.map((item) => (
              <li key={item} className="before:content-['•'] before:mr-2 before:text-basilico">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
