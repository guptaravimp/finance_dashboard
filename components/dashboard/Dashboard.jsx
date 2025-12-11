import React, { useEffect, useState } from 'react'
import useStore from '@/stores/Dashboardstore'
import StockCard from '../widgets/StockCard'
import StockTable from '../widgets/StockTable'
import StockChart from '../widgets/StockChart'
import { IoIosAddCircle } from "react-icons/io";
import AddWidgetModal from "@/components/AddWidgetModal"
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
      className={`w-[40%] h-[500px] rounded-2xl transition-all duration-200 ${isDragging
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
  const [openModal, setOpenModal] = useState(false);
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
    <div className='relative min-h-screen py-8 px-6'>
      <div className='max-w-[1800px] mx-auto'>
        {widgets.length === 0 ? (

          <button className='flex flex-col items-center justify-center min-h-[40vh]  cursor-pointer' onClick={()=>setOpenModal(!openModal)}>

              <div className='text-center p-12 rounded-2xl  backdrop-blur-sm shadow-lg border border-gray-200 dark:border-gray-800'>
                <IoIosAddCircle className='mx-auto mb-4 text-6xl ' />
                <h3 className='text-2xl font-bold  mb-2'>No Widgets Yet</h3>
                <p className=' mb-6'>Start by adding your first stock widget from the navbar</p>
              </div>
          </button>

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

                <button className='h-[200px] w-[30%] min-w-[200px]  cursor-pointer ' onClick={()=>setOpenModal(!openModal)}>
                  <div className={`h-[200px] w-full min-w-[400px] rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-700
                    flex flex-col justify-center items-center text-4xl  transition-all duration-300 cursor-pointer group`}>
                    <IoIosAddCircle
                      size={60}
                      className=' group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors duration-300 mb-2'
                    />
                    <p className='text-sm font-medium  group-hover:text-blue-600 dark:group-hover:text-blue-400 mt-2'>
                      Add Widget
                    </p>
                  </div>
                </button>

              </div>
            </SortableContext>
          </DndContext>
        )}
      </div>
      {
        openModal && (
          <AddWidgetModal openModal={openModal} setOpenModal={setOpenModal} />
        )
      }

    </div>
  )
}

export default Dashboard
