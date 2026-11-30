import { ICreateSeat, ICreateUserPayload, IFindOneUser } from "../types/user.type";
import bcrypt from "bcryptjs";
import { User } from './../types/user.type';
import { prisma } from "../libs/prisma";


// get user

const getUser = async () => {
  // const user = await db.orm.public.User.all();
  const user = await prisma.user.findMany()
  return user;
};

// get unique user

const getUniqueUser = async (id: number) => {
  // const user = await db.orm.public.User.where({ id }).first();
  const user = await prisma.user.findFirst({
    where: {
      id
    }
  })
  return user;
};

//  idy would be email or phone
const findWithEmailOrPhone = async (identity: string) => {
  // const user = await db.orm.public.User.where((u) =>
  //   or(u.email.eq(identity), u.phone.eq(identity)),
  // ).first();
  const user = await prisma.user.findFirst({
    where: {
      OR: [
        { email: identity },
      { phone: identity },
      ]
    }
  })
  return user;
};

// user create
const createUser = async (data: ICreateUserPayload) => {
  const { phone, username, email, password, age } = data;
  const hashedPassword = await bcrypt.hash(password, 10);
  // const user = await db.orm.public.User.create({
  //   phone,
  //   username,
  //   email,
  //   password: hashedPassword,
  //   age,
  // });
  const user = await prisma.user.create({
    data: {
      phone,
    username,
    email,
    password: hashedPassword,
    age,
    }
  })
  return user;
};

// update user

const updateUser = async (
  id: number,
  data: {
    username: string;
    phone: string;
    age: number;
    email: string;
    password: string;
  },
) => {
  // const user = await db.orm.public.User.where({ id }).update({
  //   username: data.username,
  //   phone: data.phone,
  //   email: data.email,
  //   age: data.age,
  //   password: data.password,
  // });
  const user = await prisma.user.update({
    where: {
      id
    },
    data: {
      username: data.username,
    phone: data.phone,
    email: data.email,
    age: data.age,
    password: data.password,
    }
  })
  return user;
};

// delete user

const deleteUser = async (id: number) => {
  // const user = await db.orm.public.User.where({ id }).delete();
  const user = await prisma.user.delete({
    where: {
      id
    }
  })
  return user;
};

// delete user close

// user book ticket

const seatCheck = async (car_no: string, seat_capacity: number, seat_no: string[]) =>
{
  // const [seatCheck, seatCount] = await Promise.all([
  //   await db.orm.public.Bus.where({
  //   car_no
  //   }).first(),
  //   await db.orm.public.Bus.where({
  //   car_no
  // }).first(),
  // ])
  const [seatCheck, seatCount] = await Promise.all([
    await prisma.bus.findFirst({
      where: {
        car_no
      }
    }),
    await prisma.bus.findFirst({
      where: {
        car_no
      }
    })
  ])
  if (
    seatCount &&
    seatCheck &&
    seatCheck?.seat_no === seat_no && (seatCount?.seat_capacity >= seat_capacity || seatCount?.seat_capacity <= seat_capacity))
  {
    return true;
  }
  return false;
}

const bookSeat = async (id: number, data: ICreateSeat ) =>
{
  const { car_no, seat_capacity, seat_no } = data;
  const isAvailableSeat = await seatCheck(car_no, seat_capacity, seat_no);
  if (isAvailableSeat === true) return JSON.parse("Seat can't available!.");
  // const bookingSeat = await db.orm.public.Bus.create({
  //   car_no,
  //   seat_capacity,
  //   seat_no
  // });
  const bookingSeat = await prisma.bus.create({
    data: {
      car_no,
    seat_capacity,
    seat_no
    }
  })
  return bookingSeat;
}

// user book ticket close

export default {
  findWithEmailOrPhone,
  createUser,
  getUser,
  getUniqueUser,
  updateUser,
  deleteUser,
  bookSeat,
};
