import { ICreateUserPayload, IFindOneUser } from "../types/user.type";
import bcrypt from "bcryptjs";
import {
  ICreateBusPayLoad,
  ICreateBusSchedulePayLoad,
} from "../types/admin.type";
import { prisma } from "../libs/prisma";

// get Admin

const getAdmins = async () => {
  const admin = prisma.admin.findMany();
  return admin;
};

// get unique Admin

const getUniqueAdmin = async (id: number) => {
  // const admin = await db.orm.public.Admin.where({ id }).first();
  const admin = await prisma.admin.findFirst({
    where: {
      id
    }
  });
  return admin;
};

//  idy would be email or phone
const findWithEmailOrPhone = async (identity: string) => {
  const admin = await prisma.admin.findFirst({
  where: {
    OR: [
      { email: identity },
      { phone: identity },
    ],
  },
});

  return admin;
};

// Admin create
const createAdmin = async (data: ICreateUserPayload) => {
  const { phone, username, email, password, age } = data;
  const hashedPassword = await bcrypt.hash(password, 10);
  // const admin = await db.orm.public.Admin.create({
  //   phone,
  //   username,
  //   email,
  //   password: hashedPassword,
  // });
  const admin = await prisma.admin.create({
    data: {
      phone,
      username,
      email,
      password:hashedPassword
    }
  })
  return admin;
};

// update Admin

const updateAdmin = async (
  id: number,
  data: {
    username: string;
    phone: string;
    email: string;
    password: string;
  },
) => {
  // const admin = await db.orm.public.Admin.where({ id }).update({
  //   username: data.username,
  //   phone: data.phone,
  //   email: data.email,
  //   password: data.password,
  // });
  const admin = await prisma.admin.update({
    where: {
      id,
    },
    data: {
      username:data.username,
      phone: data.phone,
      email: data.email,
      password:data.password
    }
  })
  return admin;
};

// delete Admin

const deleteAdmin = async (id: number) => {
  // const admin = await db.orm.public.Admin.where({ id }).delete();
  const admin = await prisma.admin.delete({
    where: {
      id
    }
  })
  return admin;
};

// delete admin close

// get bus list

const getBusList = async () => {
  // const busList = await db.orm.public.Bus.all();
  const busList = await prisma.bus.findMany()
  return busList;
};

// get bus list close

// create bus
const createBus = async (data: ICreateBusPayLoad) => {
  const { car_no, seat_no, seat_capacity } = data;
  // const bus = await db.orm.public.Bus.create({
  //   car_no,
  //   seat_no,
  //   seat_capacity,
  // });
  const bus = await prisma.bus.create({
    data: {
      car_no,
      seat_no,
      seat_capacity
    }
  })
  return bus;
};

// create bus close

// create bus schedule

const isScheduled = async (
  bus_id: number,
  departTime: Date,
  estArrivalTime: Date,
) => {
  // const [st_time, ed_time] = await Promise.all([
  //   db.orm.public.BusSchedule.where({ bus_id }).first(),
  //   db.orm.public.BusSchedule.where({ bus_id }).first(),
  // ]);
  const [st_time, ed_time] = await Promise.all([
    prisma.busSchedule.findFirst({
      where: {
        bus_id
      }
    }),
    prisma.busSchedule.findFirst({
      where: {
        bus_id
      }
    })
  ])

  if (
    st_time &&
    ed_time &&
    st_time.depart_time >= departTime &&
    ed_time.est_arrival_time <= estArrivalTime
  ) {
    // const schedule = await db.orm.public.BusSchedule.create({
    //   bus_id,
    //   depart_time: departTime,
    //   est_arrival_time: estArrivalTime,
    //   per_seat_cost: perSeatCost,
    // });

    return true;
  }
  return false;
};

const createBusSchedule = async (data: ICreateBusSchedulePayLoad) => {
  const { bus_id, depart_time, est_arrival_time, per_seat_cost } = data;
  const departTime = new Date(depart_time);
  const estArrivalTime = new Date(est_arrival_time);

  const isExisted = await isScheduled(bus_id, departTime, estArrivalTime);
  if (isExisted === true) return JSON.parse("Bus Schedule is already existed");
  // const schedule = await db.orm.public.BusSchedule.create({
  //   bus_id,
  //   depart_time: departTime,
  //   est_arrival_time: estArrivalTime,
  //   per_seat_cost: per_seat_cost,
  // });
  const schedule = await prisma.busSchedule.create({
    data: {
      bus_id,
      depart_time: departTime,
      est_arrival_time: estArrivalTime,
      per_seat_cost: per_seat_cost,
    }
  })
  return schedule;
};

// create bus schedule close

// get bus schedule

const getBusSchedule = async () => {
  // const getSchedule = await db.orm.public.BusSchedule.all();
  const getSchedule = await prisma.busSchedule.findMany()
  return getSchedule;
};

// get bus schedule close

// update bus

const updateBus = async (id: number, data: ICreateBusPayLoad) => {
  // const updateBus = await db.orm.public.Bus.where({ id }).update({
  //   car_no: data.car_no,
  //   seat_no: data.seat_no,
  //   seat_capacity: data.seat_capacity,
  // });
  const updateBus = await prisma.bus.update({
    where: {
      id
    },
    data: {
      car_no: data.car_no,
      seat_no: data.seat_no,
      seat_capacity: data.seat_capacity,
    }
  })
  return updateBus;
};

// update bus close

// update bus schedule

const updateBusSchedule = async (
  id: number,
  data: ICreateBusSchedulePayLoad,
) => {
  // const updateBusSchedule = await db.orm.public.BusSchedule.where({
  //   id,
  // }).update({
  //   bus_id: data.bus_id,
  //   depart_time: new Date(data.depart_time),
  //   est_arrival_time: new Date(data.est_arrival_time),
  //   per_seat_cost: data.per_seat_cost,
  // });
  const updateBusSchedule = await prisma.busSchedule.update({
    where: {
      id
    },
    data: {
      bus_id: data.bus_id,
      depart_time: new Date(data.depart_time),
      est_arrival_time: new Date(data.est_arrival_time),
      per_seat_cost: data.per_seat_cost,
    }
  })
  return updateBusSchedule;
};

// update bus schedule

// delete bus

const deleteBus = async (id: number) => {
  // const deleteBus = await db.orm.public.Bus.where({ id }).delete();
  const deleteBus = await prisma.bus.delete({
    where: {
      id
    }
  })
  return deleteBus;
};

// delete bus close

// delete bus schedule

const deleteBusSchedule = async (id: number) => {
  // const deleteBusSchedule = await db.orm.public.Bus.where({ id }).delete();
  const deleteBusSchedule = await prisma.bus.delete({
    where: {
      id
    }
  })
  return deleteBusSchedule;
};

// delete bus schedule close

export default {
  findWithEmailOrPhone,
  createAdmin,
  getAdmins,
  getUniqueAdmin,
  updateAdmin,
  deleteAdmin,
  createBus,
  createBusSchedule,
  getBusList,
  getBusSchedule,
  updateBus,
  updateBusSchedule,
  deleteBus,
  deleteBusSchedule,
};
