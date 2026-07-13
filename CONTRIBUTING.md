
# Guía de Contribución

¡Gracias por tu interés en contribuir al Sistema de Monitoreo MUX! 

## 🚀 Cómo Contribuir

### 1. Fork y Clone
```bash
git fork https://github.com/tu-usuario/mexico-map-tracker
git clone https://github.com/tu-usuario/mexico-map-tracker.git
cd mexico-map-tracker
```

### 2. Configurar Entorno
```bash
npm install
npm run dev
```

### 3. Crear Nueva Rama
```bash
git checkout -b feature/nueva-funcionalidad
# o
git checkout -b bugfix/correcion-error
```

### 4. Desarrollo
- Sigue las convenciones de código existentes
- Usa TypeScript para type safety
- Mantén la consistencia en el estilo UI
- Añade comentarios cuando sea necesario

### 5. Commit y Push
```bash
git add .
git commit -m "feat: agregar nueva funcionalidad de monitoreo"
git push origin feature/nueva-funcionalidad
```

### 6. Pull Request
- Describe claramente los cambios
- Incluye screenshots si hay cambios UI
- Referencia issues relacionados

## 📋 Convenciones

### Commits
Usa formato conventional commits:
- `feat:` nueva funcionalidad
- `fix:` corrección de bug
- `docs:` cambios en documentación
- `style:` formato, espacios, etc.
- `refactor:` refactoring de código
- `test:` agregar tests
- `chore:` tareas de mantenimiento

### Código
- TypeScript estricto
- Componentes funcionales con hooks
- Tailwind CSS para estilos
- Nombres descriptivos en inglés
- Interfaces bien definidas

### Estructura de Archivos
```
client/src/
  ├── components/     # Componentes reutilizables
  ├── pages/          # Páginas por ciudad
  ├── hooks/          # Custom hooks
  └── lib/            # Utilidades

server/
  ├── index.ts        # Servidor principal
  ├── routes.ts       # API routes
  └── storage.ts      # Gestión datos
```

## 🐛 Reportar Bugs

Usa el template de issue:
- **Descripción**: Qué pasó y qué esperabas
- **Pasos para reproducir**: Lista detallada
- **Ambiente**: SO, navegador, Node version
- **Screenshots**: Si aplica

## 💡 Sugerir Funcionalidades

- Verifica que no exista ya el issue
- Describe el problema que soluciona
- Propón una solución específica
- Considera el impacto en la arquitectura

## 🔍 Proceso de Review

1. **Automated checks**: CI/CD debe pasar
2. **Code review**: Al menos 1 aprobación
3. **Testing**: Funcionalidad probada
4. **Documentation**: README actualizado si es necesario

## 📞 Contacto

- Issues: Para bugs y features
- Discussions: Para preguntas generales
- Email: Para asuntos privados

¡Gracias por hacer mejor el sistema de monitoreo! 🎉
