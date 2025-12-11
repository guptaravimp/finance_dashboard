import React, { useEffect } from 'react'
import useStore from '@/stores/Dashboardstore'
import StockCard from '../widgets/StockCard'
import StockTable from '../widgets/StockTable'
import StockChart from '../widgets/StockChart'
import { IoIosAddCircle } from "react-icons/io";

import { DndContext, closestCenter } from '@dnd-kit/core'
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from "@dnd-kit/utilities"

function SortableWidget({ widget }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: widget.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    marginBottom: "1.5rem",
  }

  return (
    <div 
      className={`w-[40%] h-[500px] rounded-2xl transition-all duration-200 ${
        isDragging 
          ? 'opacity-50 scale-95 shadow-2xl ring-4 ring-blue-400 ring-opacity-50' 
          : 'opacity-100 hover:shadow-xl'
      }`}
      ref={setNodeRef} 
      style={style} 
      {...attributes} 
      {...listeners}
    >
      <div className="cursor-grab active:cursor-grabbing h-full">
        {
          widget.displayMode === 'card' && (
            <StockCard symbol={widget.symbol} apiUrl={widget.apiUrl} />
          )
        }
        {
          widget.displayMode === 'table' && (
            <StockTable symbol={widget.symbol} apiUrl={widget.apiUrl} />
          )
        }
        {
          widget.displayMode === 'chart' && (
            <StockChart symbol={widget.symbol} apiUrl={widget.apiUrl} />
          )
        }
      </div>
    </div>
  )
}
function Dashboard() {
  const widgets = useStore((state) => state.widgets);
  const setWidgets = useStore((state) => state.setWidgets);

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const oldIndex = widgets.findIndex((w) => w.id === active.id);
      const newIndex = widgets.findIndex((w) => w.id === over.id);
      const newWidget = arrayMove(widgets, oldIndex, newIndex);
      setWidgets(newWidget);
    }

  }
  useEffect(() => {
    console.log("widgets are", widgets)
  }, [widgets])
  
  return (
    <div className='min-h-screen py-8 px-6'>
      <div className='max-w-[1800px] mx-auto'>
        {widgets.length === 0 ? (
          <div className='flex flex-col items-center justify-center min-h-[60vh]'>
            <div className='text-center p-12 rounded-2xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm shadow-lg border border-gray-200 dark:border-gray-800'>
              <IoIosAddCircle className='mx-auto mb-4 text-6xl text-gray-400 dark:text-gray-600' />
              <h3 className='text-2xl font-bold text-gray-900 dark:text-white mb-2'>No Widgets Yet</h3>
              <p className='text-gray-600 dark:text-gray-400 mb-6'>Start by adding your first stock widget from the navbar</p>
            </div>
          </div>
        ) : (
          <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext 
              items={widgets.map((widget) => widget.id)} 
              strategy={verticalListSortingStrategy}
            >
              <div className='flex gap-8 justify-evenly w-full flex-wrap'>
                {
                  widgets.map((widget) => (
                    <SortableWidget key={widget.id} widget={widget} />
                  ))
                }
                <div className={`h-[200px] w-[40%] min-w-[400px] rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-700
                    flex flex-col justify-center items-center text-4xl  transition-all duration-300 cursor-pointer group`}>
                  <IoIosAddCircle 
                    size={60} 
                    className='text-gray-400 dark:text-gray-600 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors duration-300 mb-2'
                  />
                  <p className='text-sm font-medium text-gray-500 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 mt-2'>
                    Add Widget
                  </p>
                </div>
              </div>
            </SortableContext>
          </DndContext>
        )}
      </div>
    </div>
  )
}

export default Dashboard
