# Templates Feature — Бизнес-логика

## Два режима работы

### Mode: EXPLORE (Read-Only)

**Когда:** Пользователь кликает "Explore with Clarioo" или "View Vendors" из карточки шаблона

**Что видит:**
- Оригинальные критерии шаблона БЕЗ изменений
- Все критерии с badge "From template" (или вообще без badge)
- НЕТ "Added by AI"
- НЕТ "Suggested to remove"
- НЕТ Adaptation Summary баннера
- Кнопка "View Vendors →" (синяя)
- CTA блок "Use This Template" внизу

**Цель:** Показать что внутри шаблона, дать оценить качество

```
┌─────────────────────────────────────────────────────────────┐
│  ② Criteria Building  •  ✓ Expert Validated    [Read-only]  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Evaluation Criteria (17)                                   │
│                                                             │
│  Feature (9)                                                │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ High-Volume Candidate Tracking                  ||| │   │
│  │ The ATS should efficiently handle...                │   │
│  └─────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ CV Parsing Automation                           ||| │   │
│  │ The system must automatically parse...              │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│                              [View Vendors →]               │
├─────────────────────────────────────────────────────────────┤
│  Want to customize? [Use This Template to Start a Project]  │
└─────────────────────────────────────────────────────────────┘
```

---

### Mode: PROJECT (Editable)

**Когда:** Пользователь кликает "Use This Template to Start a Project"

**Что происходит:**
1. Создаётся новый проект (projectId)
2. AI анализирует описание пользователя (companyContext + solutionNeed)
3. AI адаптирует критерии шаблона:
   - Оставляет релевантные → "From template"
   - Добавляет новые под запрос → "Added by AI"
   - Помечает нерелевантные → "Suggested to remove"

**Что видит:**
- Adaptation Summary баннер: "15 kept • 2 added • 1 to remove"
- Критерии трёх типов с разными стилями
- Кнопки Keep/Remove для suggested-remove
- Edit иконки на hover
- Кнопка "Find Vendors →" (зелёная)
- Badge "Editable" вместо "Read-only preview"

**Цель:** Дать пользователю контроль над критериями, показать что AI сделал

```
┌─────────────────────────────────────────────────────────────┐
│  ② Criteria Building  •  ✎ Editable                         │
├─────────────────────────────────────────────────────────────┤
│  ┌─ Criteria adapted to your request ───────────────────┐  │
│  │  ↔  15 kept  •  2 added  •  1 to remove              │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  Evaluation Criteria (18)                                   │
│                                                             │
│  Feature (10)                                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ High-Volume Candidate Tracking [From template]  ||| │   │
│  └─────────────────────────────────────────────────────┘   │
│  ┌─ bg-blue-50, blue border ───────────────────────────┐   │
│  │ After-hours Call Handling [⚡ Added by AI]      ||· │   │
│  └─────────────────────────────────────────────────────┘   │
│  ┌ ─ ─ dashed orange border, opacity-60 ─ ─ ─ ─ ─ ─ ─ ─┐   │
│  │ ̶H̶I̶P̶A̶A̶ ̶C̶o̶m̶p̶l̶i̶a̶n̶c̶e̶ [🗑 Suggested]  [Keep][Remove] │   │
│  └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┘   │
│                                                             │
│                              [Find Vendors →]               │
└─────────────────────────────────────────────────────────────┘
```

---

## Логика отображения критериев

### По режиму

| Поле/Элемент | EXPLORE | PROJECT |
|--------------|---------|---------|
| Adaptation Summary | ❌ Скрыт | ✅ Показан |
| Badge "Read-only preview" | ✅ | ❌ |
| Badge "Editable" | ❌ | ✅ |
| Критерии source="template" | ✅ Без badge или серый | ✅ С badge "From template" |
| Критерии source="ai-added" | ❌ НЕ показывать | ✅ Синий стиль |
| Критерии source="suggested-remove" | ❌ НЕ показывать | ✅ Оранжевый dashed |
| Edit иконка на hover | ❌ | ✅ |
| Keep/Remove кнопки | ❌ | ✅ (только для suggested-remove) |
| Кнопка "View Vendors" | ✅ Синяя | ❌ |
| Кнопка "Find Vendors" | ❌ | ✅ Зелёная |
| CTA "Use This Template" | ✅ | ❌ |

### По source критерия

| Source | Background | Border | Badge | Title | Actions |
|--------|------------|--------|-------|-------|---------|
| template | `bg-gray-50` | `border-transparent` | Серый "From template" | Обычный | Edit |
| ai-added | `bg-blue-50` | `border-blue-200` | Синий "⚡ Added by AI" | Обычный | Edit |
| suggested-remove | `bg-orange-50/50` | `border-dashed border-orange-300` | Оранжевый "🗑 Suggested to remove" | `line-through` | Keep, Remove, Edit |

---

## Данные критериев

### Для EXPLORE режима

Используй только критерии из шаблона (source не нужен, все "template"):

```js
// В explore режиме загружаем оригинальные критерии шаблона
const exploreCriteria = template.criteria; // или fetch из API
```

### Для PROJECT режима

После клонирования AI возвращает адаптированные критерии:

```js
// После "Use This Template" — AI адаптирует критерии
const projectCriteria = {
  items: [
    { id: '1', name: '...', source: 'template', ... },
    { id: '2', name: '...', source: 'template', ... },
    { id: '3', name: '...', source: 'ai-added', ... },
    { id: '4', name: '...', source: 'suggested-remove', ... },
  ],
  stats: {
    kept: 15,
    added: 2,
    toRemove: 1
  }
};
```

---

## Flow переходов

```
                    ┌─────────────────┐
                    │    TEMPLATES    │
                    │    (Landing)    │
                    └────────┬────────┘
                             │
            ┌────────────────┴────────────────┐
            │                                 │
            ▼                                 │
   "Explore with Clarioo"                     │
            │                                 │
            ▼                                 │
┌───────────────────────┐                     │
│   CRITERIA (EXPLORE)  │                     │
│   - Read-only         │                     │
│   - Original criteria │                     │
│   - No AI changes     │                     │
└───────────┬───────────┘                     │
            │                                 │
            │ "Use This Template"             │
            ▼                                 │
┌───────────────────────┐                     │
│   CRITERIA (PROJECT)  │◄────────────────────┘
│   - Editable          │   "Use This Template" 
│   - AI-adapted        │   (напрямую с лендинга)
│   - 3 types of badges │
└───────────┬───────────┘
            │
            │ "Find Vendors"
            ▼
┌───────────────────────┐
│       VENDORS         │
│   (следующий этап)    │
└───────────────────────┘
```

---

## Реализация в коде

### CriteriaView.jsx

```jsx
function CriteriaView({ mode, templateId, projectId }) {
  // mode: 'explore' | 'project'
  
  const isExplore = mode === 'explore';
  const isProject = mode === 'project';
  
  // Загрузка данных в зависимости от режима
  const { criteria, stats } = isExplore 
    ? useTemplateCriteria(templateId)  // оригинальные критерии
    : useProjectCriteria(projectId);    // адаптированные AI
  
  // Фильтрация критериев для explore (только template)
  const visibleCriteria = isExplore
    ? criteria.filter(c => c.source === 'template' || !c.source)
    : criteria;
  
  return (
    <div>
      {/* Header */}
      <Header>
        <StepIndicator step={2} label="Criteria Building" />
        {isExplore && <Badge variant="expert-validated">Expert Validated</Badge>}
        {isExplore && <Badge variant="readonly">Read-only preview</Badge>}
        {isProject && <Badge variant="editable">Editable</Badge>}
      </Header>
      
      {/* Adaptation Summary — только для project */}
      {isProject && stats && (
        <AdaptationSummary 
          kept={stats.kept} 
          added={stats.added} 
          toRemove={stats.toRemove} 
        />
      )}
      
      {/* Критерии */}
      <CriteriaList 
        criteria={visibleCriteria}
        readonly={isExplore}
      />
      
      {/* Footer */}
      <Footer>
        {isExplore && (
          <>
            <Button variant="primary" onClick={goToVendors}>
              View Vendors →
            </Button>
          </>
        )}
        {isProject && (
          <Button variant="success" onClick={goToVendors}>
            Find Vendors →
          </Button>
        )}
      </Footer>
      
      {/* CTA — только для explore */}
      {isExplore && (
        <UseTemalateCTA onClick={() => startProject(templateId)} />
      )}
    </div>
  );
}
```

### CriterionItem.jsx

```jsx
function CriterionItem({ criterion, readonly, onEdit, onKeep, onRemove }) {
  const { source = 'template' } = criterion;
  
  // В readonly режиме не показываем ai-added и suggested-remove
  // (но это лучше фильтровать на уровне выше в CriteriaView)
  
  return (
    <div className={getContainerStyles(source)}>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <h4 className={getTitleStyles(source)}>{criterion.name}</h4>
          {!readonly && <SourceBadge source={source} />}
        </div>
        <p className="text-xs text-gray-500">{criterion.description}</p>
      </div>
      
      <div className="flex items-center gap-2">
        {/* Keep/Remove только для suggested-remove и не readonly */}
        {!readonly && source === 'suggested-remove' && (
          <>
            <button onClick={onKeep}>Keep</button>
            <button onClick={onRemove}>Remove</button>
          </>
        )}
        
        <PriorityIndicator priority={criterion.priority} />
        
        {/* Edit только если не readonly */}
        {!readonly && <EditButton onClick={onEdit} />}
      </div>
    </div>
  );
}
```

---

## Чеклист для проверки

### EXPLORE режим
- [ ] НЕТ Adaptation Summary баннера
- [ ] Показан badge "Expert Validated"
- [ ] Показан badge "Read-only preview"
- [ ] Все критерии без особых стилей (или с серым "From template")
- [ ] НЕТ синих критериев "Added by AI"
- [ ] НЕТ оранжевых критериев "Suggested to remove"
- [ ] НЕТ edit иконок
- [ ] Есть кнопка "View Vendors →" (синяя)
- [ ] Есть CTA "Use This Template"

### PROJECT режим
- [ ] ЕСТЬ Adaptation Summary с числами
- [ ] Показан badge "Editable"
- [ ] НЕТ badge "Read-only preview"
- [ ] Критерии "From template" — серый стиль
- [ ] Критерии "Added by AI" — синий фон, синий border
- [ ] Критерии "Suggested to remove" — оранжевый dashed, strikethrough
- [ ] ЕСТЬ edit иконки на hover
- [ ] ЕСТЬ Keep/Remove кнопки на suggested-remove
- [ ] Есть кнопка "Find Vendors →" (зелёная)
- [ ] НЕТ CTA "Use This Template"
