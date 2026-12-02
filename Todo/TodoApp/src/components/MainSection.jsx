import React, { useEffect, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css"; // Import base calendar styles
import "./HighlightedCalendar.css"; // Your custom styles
import Task from "./Task";
const MainSection = () => {
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({
    id: "",
    title: "",
    description: "",
    date: "",
    status: false,
  });
  const task = [
    {
      id: Date.now(),
      title: "Learn Javascript",
      description: "Master the language powering the modern web.",
      date: "06-07-2025",
      status: false,
    },
    {
      id: Date.now()+1,
      title: "Learn Javascript",
      description: "Master the language powering the modern web.",
      date: "07-07-2025",
      status: false,
    },
    {
      id: Date.now()+2,
      title: "Learn Javascript",
      description: "Master the language powering the modern web.",
      date: "07-07-2025",
      status: false,
    },
    {
      id: Date.now()+3,
      title: "Learn Javascript",
      description: "Master the language powering the modern web.",
      date: "07-07-2025",
      status: false,
    },
  ];
  useEffect(() => {
    setTasks(task);
  }, []);

  const addTask = (e) => {
    e.preventDefault();
    const current = new Date();
    const todayDate = `${current.getDate()}/${
      current.getMonth() + 1
    }/${current.getFullYear()}`;
    setFormData({
      ...formData,
      id: Date.now(),
      date: todayDate,
    });
    setTasks((prevTasks) => [...prevTasks, formData]);
    setFormData({
      title: "",
      description: "",
      date: "",
      status: false,
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };
  const handleEdit = (taskid) => {
    
  };
  const handleDelete = (taskid) => {
    setTasks((prevTasks)=>
      prevTasks.filter(task => task.id!=taskid)
    )
  };
  const completeTask = (taskid) => {
  setTasks(prevTasks =>
    prevTasks.map(task =>
      task.id === taskid
        ? { ...task, status: !task.status }
        : task
    )
  );
};

  return (
    <div className="">
      <h1 className="text-center font-roboto text-5xl font-semibold my-10">
        Hello, Aqeel ,{" "}
        <span className="text-[#63605F]"> Start planning today</span>
      </h1>
      <div className="bg-[#FAF7F2] h-full mx-10 mb-10 rounded-2xl">
        <div className="py-8 px-12">
          <div className="flex justify-between ">
            <div className="left  mt-8">
              <h3 className="font-island text-[#F87777] text-5xl">Sunday</h3>
              <div className="calendar mt-4 ">
                <h3 className="font-ubuntu text-2xl">04, April 2024</h3>
                <Calendar
                  className={`bg-white  rounded-xl mt-2 text-center text-lg p-4`}
                />
              </div>
            </div>
            <div className="right w-[824px]">
              <form
                onSubmit={addTask}
                className="flex justify-between font-ubuntu text-sm"
              >
                <input
                  className="bg-[#DBE2EF] rounded-md py-2 px-6 text-[#7B7B7B] outline-2 outline-[#B1B1B1]/40 "
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Type Title Of Task"
                />
                <input
                  className="bg-[#DBE2EF] rounded-md py-2 px-6 text-[#7B7B7B] outline-2 outline-[#B1B1B1]/40 w-[400px]"
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Detail of your task"
                />
                <button
                  className="text-white py-2 px-8 bg-[#5C9967] text-2xl rounded-r-md hover:cursor-pointer"
                  type="submit"
                >
                  +
                </button>
              </form>

              <div className="flex justify-between mt-8 text-[#4B332F]">
                <div className="flex gap-6">
                  <button className="flex items-center rounded-sm gap-2 font-inter font-semibold p-2 text-sm bg-[#F0D1A8]">
                    <p>By Category</p>
                    <i class="ri-expand-up-down-fill"></i>
                  </button>
                  <button className="flex items-center rounded-sm gap-2 font-inter font-semibold p-2 text-sm bg-[#F0D1A8]">
                    <p>By Priority</p>
                    <i class="ri-expand-up-down-fill "></i>
                  </button>
                </div>
                <form
                  action=""
                  className="flex p-2 outline-3 outline-[#F0D1A8] rounded-lg"
                >
                  <input
                    className="outline-none text-[#006D77]"
                    type="text"
                    placeholder="Search by name"
                  />
                  <button>
                    <i class="ri-search-line text-xl font-bold"></i>
                  </button>
                </form>
              </div>
              <div className=" flex flex-wrap gap-6 taskCards font-inter mt-6 min-h-[336px] ">
                {tasks.map((t) => (
                  <Task
                    task={t}
                    operations={{ completeTask, handleEdit, handleDelete }}
                  />
                ))}
              </div>
              <div className="w-full my-4 flex justify-center items-center">
                <button className="font-inter font-bold text-[#4B332F] border-2 border-[#F2B258] px-4 py-2 text-center">
                  Load More
                </button>
              </div>
            </div>
          </div>
          <div className="w-full flex justify-between">
            <div className="flex flex-col justify-center items-center bg-[#F0D1A8] w-fit rounded-2xl px-4 py-4">
              <h3 className="font-inter font-bold text-sm w-[100px] text-center text-[#3A3A36] mb-2">
                COMPLETED TASKS
              </h3>
              <span className="font-inter font-black text-[#3A3A36] text-4xl">
                04
              </span>
            </div>
            <div className="flex flex-col justify-center items-center bg-[#C4A49F] w-fit rounded-2xl px-4 py-4">
              <h3 className="font-inter font-bold text-sm w-[100px] text-center text-[#3A3A36] mb-2">
                PENDING TASKS
              </h3>
              <span className="font-inter font-black text-[#3A3A36] text-4xl">
                15
              </span>
            </div>
            <div className="w-4xl flex justify-between items-center px-10 bg-white rounded-2xl drop-shadow-xl">
              <div>
                <p className="font-medium text-[#0B87AC] text-xl">
                  Tasks Created
                </p>
                <span className="font-inter font-bold text-3xl text-black">
                  1,500
                </span>
              </div>
              <div>
                <p className="font-medium text-[#0B87AC] text-xl">
                  25k+ <span className="text-[#101113] ">Active Users</span>
                </p>
                <img className="w-[170px]" src="/assets/Avatars.png" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainSection;
