"use client";
import { Button } from "@/components/ui/button";
import { Title } from "@mantine/core";
import { Separator } from "@radix-ui/react-separator";
import React from "react";

const FormFundamentalPage = () => {
  interface OccupantDetails {
    name: string;
    id: string;
  }

  interface Tier {
    id: string;
    name: TheaterTier | TribuneTier;
    price: number | null;
    color: string;
  }

  interface Seat {
    id: string;
    name: string;
    prefix?: string;
    suffix?: string;
    isOccupied: boolean;
    seatNumber: number;
    tier: Tier;
    occupantDetails?: OccupantDetails;
  }

  interface Layout {
    id: string;
    name: string;
    length: number;
    isFull: boolean;
    type: string;
    seats: Seat[];
  }

  // Create a type that maps layout names to Layout objects
  type LayoutString =
    | "leftWing"
    | "leftSubwingA"
    | "leftSubwingB"
    | "mainSectionA"
    | "mainSectionB"
    | "mainSubsectionA"
    | "mainSubsectionB"
    | "mainSubsectionC"
    | "rightWing"
    | "rightSubwingA"
    | "rightSubwingB";

  type LayoutsMap = {
    [key in LayoutString]: Layout;
  };

  type TheaterTier =
    | "Platinum Citra Biru"
    | "Gold Citra Ceria"
    | "Bronze Aku Makin Cinta"
    | "Test";

  type TribuneTier = "Platinum Citra Pesona" | "Gold Citra Khayalku";

  const generateTier = (layout: string, seatNumber: number): Tier => {
    switch (layout) {
      case "Left Wing Layout":
        if (seatNumber <= 12) {
          return {
            id: "1",
            name: "Platinum Citra Biru",
            price: 1,
            color: "#09A8F3",
          };
        } else if (seatNumber <= 25) {
          return {
            id: "1",
            name: "Gold Citra Ceria",
            price: 1,
            color: "#FDFB72",
          };
        } else {
          return {
            id: "1",
            name: "Bronze Aku Makin Cinta",
            price: 1,
            color: "#E27FDE",
          };
        }
      case "Left Subwing Layout A":
        if (seatNumber <= 16) {
          return {
            id: "1",
            name: "Platinum Citra Pesona",
            price: 1,
            color: "#09A8F3",
          };
        } else {
          return {
            id: "1",
            name: "Gold Citra Khayalku",
            price: 1,
            color: "#FDFB72",
          };
        }
      case "Left Subwing Layout B":
        if (seatNumber <= 12) {
          return {
            id: "1",
            name: "Platinum Citra Pesona",
            price: 1,
            color: "#09A8F3",
          };
        } else {
          return {
            id: "1",
            name: "Gold Citra Khayalku",
            price: 1,
            color: "#FDFB72",
          };
        }
      case "Main Section A":
        if (seatNumber <= 30) {
          return {
            id: "1",
            name: "Platinum Citra Biru",
            price: 1,
            color: "#09A8F3",
          };
        } else if (seatNumber <= 50) {
          return {
            id: "2",
            name: "Gold Citra Ceria",
            price: 1,
            color: "#FDFB72",
          };
        } else {
          return {
            id: "3",
            name: "Bronze Aku Makin Cinta",
            price: 1,
            color: "#E27FDE",
          };
        }
      case "Main Section B":
        if (seatNumber <= 30) {
          return {
            id: "1",
            name: "Platinum Citra Biru",
            price: 1,
            color: "#09A8F3",
          };
        } else if (seatNumber <= 50) {
          return {
            id: "2",
            name: "Gold Citra Ceria",
            price: 1,
            color: "#FDFB72",
          };
        } else {
          return {
            id: "3",
            name: "Bronze Aku Makin Cinta",
            price: 1,
            color: "#E27FDE",
          };
        }
      case "Main Subsection A":
        if (seatNumber <= 12) {
          return {
            id: "1",
            name: "Platinum Citra Pesona",
            price: 1,
            color: "#09A8F3",
          };
        } else {
          return {
            id: "1",
            name: "Gold Citra Khayalku",
            price: 1,
            color: "#FDFB72",
          };
        }
      case "Main Subsection B":
        if (seatNumber <= 40) {
          return {
            id: "1",
            name: "Platinum Citra Pesona",
            price: 1,
            color: "#09A8F3",
          };
        } else {
          return {
            id: "1",
            name: "Gold Citra Khayalku",
            price: 1,
            color: "#FDFB72",
          };
        }
      case "Main Subsection C":
        if (seatNumber <= 12) {
          return {
            id: "1",
            name: "Platinum Citra Pesona",
            price: 1,
            color: "#09A8F3",
          };
        } else {
          return {
            id: "1",
            name: "Gold Citra Khayalku",
            price: 1,
            color: "#FDFB72",
          };
        }
      case "Right Wing Layout":
        if (seatNumber <= 12) {
          return {
            id: "1",
            name: "Platinum Citra Biru",
            price: 1,
            color: "#09A8F3",
          };
        } else if (seatNumber <= 25) {
          return {
            id: "1",
            name: "Gold Citra Ceria",
            price: 1,
            color: "#FDFB72",
          };
        } else {
          return {
            id: "1",
            name: "Bronze Aku Makin Cinta",
            price: 1,
            color: "#E27FDE",
          };
        }
      case "Right Subwing Layout A":
        if (seatNumber <= 12) {
          return {
            id: "1",
            name: "Platinum Citra Pesona",
            price: 1,
            color: "#09A8F3",
          };
        } else {
          return {
            id: "1",
            name: "Gold Citra Khayalku",
            price: 1,
            color: "#FDFB72",
          };
        }
      case "Right Subwing Layout B":
        if (seatNumber <= 12) {
          return {
            id: "1",
            name: "Platinum Citra Pesona",
            price: 1,
            color: "#09A8F3",
          };
        } else {
          return {
            id: "1",
            name: "Gold Citra Khayalku",
            price: 1,
            color: "#FDFB72",
          };
        }

      default:
        return {
          id: "1",
          name: "Test",
          price: 1,
          color: "#F5F5F5",
        };
    }
  };

  const generateSeats = (
    layoutName: string,
    length: number,
    type: "tribune" | "theater"
  ): Seat[] => {
    const seats: Seat[] = [];
    for (let i = 1; i <= length; i++) {
      seats.push({
        id: String(i),
        name: `${layoutName} Seat ${i}`,
        // prefix: `${layoutName}_Prefix_${i}`,
        // suffix: `${layoutName}_Suffix_${i}`,
        seatNumber: i,
        isOccupied: false,
        tier: generateTier(layoutName, i),
      });
    }
    return seats;
  };

  const layouts: LayoutsMap = {
    leftWing: {
      id: String(1),
      name: "Left Wing Layout",
      length: 42,
      isFull: false,
      type: "theater",
      seats: generateSeats("Left Wing Layout", 42, "theater"),
    },
    leftSubwingA: {
      id: String(1),
      name: "Left Subwing Layout A",
      length: 20,
      isFull: false,
      type: "tribune",
      seats: generateSeats("Left Subwing Layout A", 20, "tribune"),
    },
    leftSubwingB: {
      id: String(1),
      name: "Left Subwing Layout B",
      length: 15,
      isFull: false,
      type: "tribune",
      seats: generateSeats("Left Subwing Layout B", 15, "tribune"),
    },
    mainSectionA: {
      id: String(1),
      name: "Main Section A",
      length: 80,
      isFull: false,
      type: "theater",
      seats: generateSeats("Main Section A", 80, "theater"),
    },
    mainSectionB: {
      id: String(1),
      name: "Main Section B",
      length: 80,
      isFull: false,
      type: "theater",
      seats: generateSeats("Main Section B", 80, "theater"),
    },
    mainSubsectionA: {
      id: String(1),
      name: "Main Subsection A",
      length: 15,
      isFull: false,
      type: "tribune",
      seats: generateSeats("Main Subsection A", 15, "tribune"),
    },
    mainSubsectionB: {
      id: String(1),
      name: "Main Subsection B",
      length: 50,
      isFull: false,
      type: "tribune",
      seats: generateSeats("Main Subsection B", 50, "tribune"),
    },
    mainSubsectionC: {
      id: String(1),
      name: "Main Subsection C",
      length: 15,
      isFull: false,
      type: "tribune",
      seats: generateSeats("Main Subsection C", 15, "tribune"),
    },
    rightWing: {
      id: String(1),
      name: "Right Wing Layout",
      length: 33,
      isFull: false,
      type: "theater",
      seats: generateSeats("Right Wing Layout", 33, "theater"),
    },
    rightSubwingA: {
      id: String(1),
      name: "Right Subwing Layout A",
      length: 15,
      isFull: false,
      type: "tribune",
      seats: generateSeats("Right Subwing Layout A", 15, "tribune"),
    },
    rightSubwingB: {
      id: String(1),
      name: "Right Subwing Layout B",
      length: 15,
      isFull: false,
      type: "tribune",
      seats: generateSeats("Right Subwing Layout B", 15, "tribune"),
    },
  };

  //   function setSeatOccupation(
  //     layoutName: string,
  //     seatNumber: number,
  //     isOccupied: boolean,
  //     occupantDetails?: OccupantDetails
  //   ): void {
  //     const layout = layouts.find((l) => l.name === layoutName);
  //     console.log(
  //       "Logic: ",
  //       layout && seatNumber > 0 && seatNumber <= layout.seats.length
  //     );
  //     console.log("seatNumber: ", seatNumber);
  //     console.log("layout.seats.length: ", layout.seats.length);
  //     console.log();
  //     console.log();
  //     if (layout && seatNumber > 0 && seatNumber <= layout.seats.length) {
  //       const seat = layout.seats[seatNumber - 1];
  //       seat.isOccupied = isOccupied;
  //       seat.occupantDetails = isOccupied ? occupantDetails : undefined;
  //     } else {
  //       console.error("Invalid layout name or seat number");
  //     }
  //   }

  // Example: Occupying a seat
  //   setSeatOccupation("Left Wing Layout Seat 1", 0, true, {
  //     name: "John Doe",
  //     id: "123456",
  //   });

  // Example: Unoccupying a seat
  //   setSeatOccupation("Left Wing Layout", 1, false);

  const LikelySeat = ({ label }: any) => (
    <div className="w-5 h-5 flex justify-center items-center bg-slate-100">
      <p className="text-xs">{label}</p>
    </div>
  );

  const SteppedSeats = () => {
    for (let i = 1; i < 7; i++) {
      console.log("The I: ", i);
      layouts.leftWing.seats
        .slice(1, i)
        .map((s, i) => <LikelySeat key={i} label={(i += 1)} />);
    }
  };

  function Grid({ seats, column }: { seats: Seat[]; column: number }) {
    const gridStyle: React.CSSProperties = {
      display: "grid",
      gridTemplateColumns: `repeat(${String(column)}, 1fr)`,
      gap: "1.5px",
    };

    const cellStyle: React.CSSProperties = {
      border: "1px solid #ccc",
      padding: "3px 8px 3px 8px",
      backgroundColor: "#f9f9f9",
      borderRadius: "4px",
      textAlign: "center",
      fontSize: "12px",
    };

    return (
      <div style={gridStyle}>
        {seats.map((seat, index) => (
          <div
            onClick={() => console.log("The Seat Data: ", seat)}
            className="cursor-pointer"
            key={index}
            style={{ ...cellStyle, backgroundColor: seat.tier.color }}
          >
            {(index += 1)}
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-5">
        <div className="flex gap-3">
          <Button onClick={() => console.log("layouts: ", layouts)}>
            Boom Layout
          </Button>
        </div>

        <Title ta={"center"}>Stage</Title>

        <div className="flex gap-3">
          {/*  */}
          <div className="w-1/5 h-full p-2.5 bg-slate-200 rounded-3xl border border-neutral-300 shadow-md">
            <div className="flex flex-col">
              <div className="p-2">
                <p className="text-center">Left Wing</p>
                <div className="flex justify-center gap-1.5">
                  <Grid seats={layouts.leftWing.seats} column={8} />
                </div>
              </div>
              <Separator className="my-2" />
              <div className="flex bg-orange-300 rounded-xl">
                <div className="w-1/2 p-2 ">
                  <p className="text-center">Left Subwing A</p>
                  <div className="flex justify-center gap-1.5">
                    <Grid seats={layouts.leftSubwingA.seats} column={4} />
                  </div>
                </div>
                <div className="w-1/2 p-2 ">
                  <p className="text-center">Left Subwing B</p>
                  <div className="flex justify-center gap-1.5">
                    <Grid seats={layouts.leftSubwingB.seats} column={3} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/*  */}
          <div className="w-3/5 h-full p-2.5 bg-slate-200 rounded-3xl border border-neutral-300 shadow-md">
            <div className="flex">
              <div className="w-1/2 p-2 ">
                <p className="text-center">Main A</p>
                <div className="flex justify-center gap-1.5">
                  <Grid seats={layouts.mainSectionA.seats} column={10} />
                </div>
              </div>
              <div className="w-1/2 p-2 ">
                <p className="text-center">Main B</p>
                <div className="flex justify-center gap-1.5">
                  <Grid seats={layouts.mainSectionB.seats} column={10} />
                </div>
              </div>
            </div>
            <Separator className="my-2" />
            <div className="flex bg-orange-300 rounded-xl">
              <div className="w-1/3 p-2 ">
                <p className="text-center">Main Subsection A</p>
                <div className="flex justify-center gap-1.5">
                  <Grid seats={layouts.mainSubsectionA.seats} column={3} />
                </div>
              </div>
              <div className="w-1/3 p-2 ">
                <p className="text-center">Main Subsection B</p>
                <div className="flex justify-center gap-1.5">
                  <Grid seats={layouts.mainSubsectionB.seats} column={10} />
                </div>
              </div>
              <div className="w-1/3 p-2 ">
                <p className="text-center">Main Subsection C</p>
                <div className="flex justify-center gap-1.5">
                  <Grid seats={layouts.mainSubsectionC.seats} column={3} />
                </div>
              </div>
            </div>
          </div>
          {/*  */}
          <div className="w-1/5 h-full p-2.5 bg-slate-200 rounded-3xl border border-neutral-300 shadow-md">
            <div className="flex flex-col">
              <div className=" p-2">
                <p className="text-center">Right Wing</p>
                <div className="flex justify-center gap-1.5">
                  <Grid seats={layouts.rightWing.seats} column={8} />
                </div>
              </div>
              <Separator className="my-2" />
              <div className="flex bg-orange-300 rounded-xl">
                <div className="w-1/2 p-2 ">
                  <p className="text-center">Right Subwing A</p>
                  <div className="flex justify-center gap-1.5">
                    <Grid seats={layouts.rightSubwingA.seats} column={3} />
                  </div>
                </div>
                <div className="w-1/2 p-2 ">
                  <p className="text-center">Right Subwing B</p>
                  <div className="flex justify-center gap-1.5">
                    <Grid seats={layouts.rightSubwingB.seats} column={3} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/*  */}
        </div>
      </div>
    </>
  );
};

export default FormFundamentalPage;
