import { useTranslations } from '../hooks/useTranslations';

/**
 * Página del Libro de Reclamaciones.
 * Reemplazar el contenido con el formulario real o redirigir a la URL externa
 * cuando esté disponible (ej: Google Forms, Typeform, etc.).
 */
export default function LibroReclamacionesPage() {
  const t = useTranslations();
  const lr = t.libroReclamaciones || {};
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="text-2xl font-bold theme-title mb-2">{lr.title}</h1>
        <p className="text-gray-600 dark:text-gray-400">
          {lr.placeholder}
        </p>
      </div>
    </div>
  );
}
