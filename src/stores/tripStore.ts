import { defineStore } from "pinia";

import { ref } from "vue";

import type {

  Trip,

  Day,

  Place,

  Expense,

  CurrencyType,

  ExpenseCategory,

} from "../types/trip";

const STORAGE_KEY = "travel-sketch";

export const useTripStore = defineStore("trip", () => {

  const trips = ref<Trip[]>([]);

  function load() {

    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) return;

    trips.value = JSON.parse(raw);

  }

  function save() {

    localStorage.setItem(

      STORAGE_KEY,

      JSON.stringify(trips.value)

    );

  }

  load();
    function autoCategory(title: string): ExpenseCategory {

    const text = title.toLowerCase();

    if (
      text.includes("早餐") ||
      text.includes("午餐") ||
      text.includes("晚餐") ||
      text.includes("火鍋") ||
      text.includes("燒肉") ||
      text.includes("餐")
    ) {
      return "餐飲";
    }

    if (
      text.includes("飯店") ||
      text.includes("酒店") ||
      text.includes("住宿") ||
      text.includes("民宿")
    ) {
      return "住宿";
    }

    if (
      text.includes("捷運") ||
      text.includes("高鐵") ||
      text.includes("火車") ||
      text.includes("機票") ||
      text.includes("uber") ||
      text.includes("計程車")
    ) {
      return "交通";
    }

    if (
      text.includes("門票") ||
      text.includes("票")
    ) {
      return "門票";
    }

    if (
      text.includes("咖啡")
    ) {
      return "咖啡";
    }

    if (
      text.includes("伴手禮")
    ) {
      return "伴手禮";
    }

    if (
      text.includes("購物")
    ) {
      return "購物";
    }

    return "其他";

  }

  function addTrip(data: {

    name: string;

    country: string;

    city: string;

    startDate: string;

    endDate: string;

    defaultCurrency: CurrencyType;

    members: string[];

  }): Trip {

    const now = new Date().toISOString();

    const trip: Trip = {

      id: crypto.randomUUID(),

      name: data.name,

      country: data.country,

      city: data.city,

      startDate: data.startDate,

      endDate: data.endDate,

      defaultCurrency: data.defaultCurrency,

      members: [...data.members],

      exchangeRate: {

        base: data.defaultCurrency,

        rates: {

          TWD: 1,

          CNY: 1,

          JPY: 1,

          USD: 1,

          EUR: 1,

          HKD: 1,

          KRW: 1,

        },

        updatedAt: now,

      },

      days: [],

      createdAt: now,

      updatedAt: now,

    };

    trips.value.push(trip);

    save();

    return trip;

  }
    function addDay(

    tripId: string,

    day: Day

  ) {

    const trip = trips.value.find(

      item => item.id === tripId

    );

    if (!trip) return;

    trip.days.push(day);

    trip.updatedAt = new Date().toISOString();

    save();

  }

  function updateDay(

    tripId: string,

    day: Day

  ) {

    const trip = trips.value.find(

      item => item.id === tripId

    );

    if (!trip) return;

    const index = trip.days.findIndex(

      item => item.id === day.id

    );

    if (index === -1) return;

    trip.days[index] = day;

    trip.updatedAt = new Date().toISOString();

    save();

  }

  function addPlace(

    tripId: string,

    dayId: string,

    place: Place

  ) {

    const trip = trips.value.find(

      item => item.id === tripId

    );

    if (!trip) return;

    const day = trip.days.find(

      item => item.id === dayId

    );

    if (!day) return;

    day.places.push(place);

    trip.updatedAt = new Date().toISOString();

    save();

  }
    function addExpense(

    tripId: string,

    dayId: string,

    expense: Expense

  ) {

    const trip = trips.value.find(

      item => item.id === tripId

    );

    if (!trip) return;

    const day = trip.days.find(

      item => item.id === dayId

    );

    if (!day) return;

    if (expense.category === "其他") {

      expense.category = autoCategory(

        expense.title

      );

    }

    day.expenses.push(expense);

    trip.updatedAt = new Date().toISOString();

    save();

  }

  function deleteExpense(

    tripId: string,

    dayId: string,

    expenseId: string

  ) {

    const trip = trips.value.find(

      item => item.id === tripId

    );

    if (!trip) return;

    const day = trip.days.find(

      item => item.id === dayId

    );

    if (!day) return;

    day.expenses = day.expenses.filter(

      item => item.id !== expenseId

    );

    trip.updatedAt = new Date().toISOString();

    save();

  }

  function getDayTotal(

    tripId: string,

    dayId: string

  ) {

    const trip = trips.value.find(

      item => item.id === tripId

    );

    if (!trip) return 0;

    const day = trip.days.find(

      item => item.id === dayId

    );

    if (!day) return 0;

    return day.expenses.reduce(

      (sum, item) => sum + item.amountTWD,

      0

    );

  }
    function getTripTotal(

    tripId: string

  ) {

    const trip = trips.value.find(

      item => item.id === tripId

    );

    if (!trip) return 0;

    return trip.days.reduce(

      (total, day) =>

        total +

        day.expenses.reduce(

          (sum, expense) =>

            sum + expense.amountTWD,

          0

        ),

      0

    );

  }

  function deleteTrip(

    tripId: string

  ) {

    trips.value = trips.value.filter(

      item => item.id !== tripId

    );

    save();

  }

  return {

    trips,

    load,

    save,

    autoCategory,

    addTrip,

    addDay,

    updateDay,

    addPlace,

    addExpense,

    deleteExpense,

    getDayTotal,

    getTripTotal,

    deleteTrip,

  };

});