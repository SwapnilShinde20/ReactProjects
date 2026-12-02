import React from 'react'

function Task({task,operations}) {
  return (
    <div className='flex justify-between px-4 py-4 bg-[#F0D1A8] text-[#3A3A36]  w-[400px] h-fit rounded-lg'>
                <div className="left">
                  <h4 className='font-bold text-xl'>
                    {task.title}
                  </h4>
                  <p  className='font-jost w-[220px] mb-6 mt-2 text-[#5C5C57] text-sm text-wrap'>
                   { task.description}
                  </p>
                  <p className='font-bold'>Start date : <span className='ml-4'>{task.date}</span></p>
                </div>
                <div className="right flex flex-col gap-2 justify-center items-center">
                  <i onClick={() => operations.completeTask(task.id)} className={`text-3xl ${task.status ?  'ri-checkbox-fill text-green-500 ' : 'ri-checkbox-line text-[#3A3A36]'}`}></i>
                  <i onClick={() => operations.handleEdit(task.id)} className="ri-edit-box-line text-3xl"></i>
                  <i onClick={() => operations.handleDelete(task.id)} className="ri-delete-bin-6-line text-3xl"></i>
                </div>
              </div>
  )
}

export default Task
