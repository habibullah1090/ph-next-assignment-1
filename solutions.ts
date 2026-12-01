const multiplyValue = (value: number, multiplier?: number): number => {
  if (multiplier !== undefined) {
    return value * multiplier;
  }
  return value * 2;
};

type InputValue = string | number | boolean;
const processInput = (value: InputValue): string | number => {
  if (typeof value === "string") {
    return value.trim().toLowerCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else {
    return value ? "Active" : "Inactive";
  }
};

type CoordinateTuple = readonly [number, number, string];
const formatCoordinate = (coordinateTuple: CoordinateTuple): string => {
  return `Location: ${coordinateTuple[2]} (${coordinateTuple[0]}, ${coordinateTuple[1]})`;
};

const concatenateArrays = <T>(...arrays: T[][]): T[] => {
  const resultArr: Array<T> = [];
  arrays.forEach((array) => {
    array.forEach((item) => resultArr.push(item));
  });
  return resultArr;
};

interface Course {
  title: string;
  students: number;
  isPublished: boolean;
}
const getPopularCourses = (
  courses: Array<Course>,
  minStudents: number,
): Array<Course> => {
  const popularCourses: Array<Course> = [];

  courses.forEach((course) => {
    if (course.students >= minStudents && course.isPublished) {
      popularCourses.push(course);
    }
  });

  return popularCourses;
};

const pluckValues = <T, K extends keyof T>(items: T[], key: K): T[K][] => {
  return items.map((item) => item[key]);
};

class Employee {
  protected name: string;
  private baseSalary: number;

  constructor(name: string, baseSalary: number) {
    this.name = name;
    this.baseSalary = baseSalary;
  }

  getDetails(): string {
    return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`;
  }
}
class Manager extends Employee {
  private department: string;

  constructor(name: string, baseSalary: number, department: string) {
    super(name, baseSalary);
    this.department = department;
  }

  getRoleInfo(): string {
    return `Manager of ${this.department}: ${this.name}`;
  }
}

const validateAgeAsync = async (age: number): Promise<string> => {
  return new Promise<string>((resolve, reject) => {
    if (age >= 18) {
      setTimeout(() => {
        resolve("Access Granted");
      }, 1000);
    } else {
      reject(new Error("Access Denied: Must be 18 or older"));
    }
  });
};
