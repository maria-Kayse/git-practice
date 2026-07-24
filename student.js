# Simple Student Management Program

students = []

def add_student(name, age, department):
    student = {
        "name": name,
        "age": age,
        "department": department
    }
    students.append(student)
    print("Student added successfully!")


def show_students():
    if len(students) == 0:
        print("No students found.")
    else:
        print("\nStudent List:")
        for student in students:
        
            print("Name:", student["name"])
            print("Age:", student["age"])
            print("Department:", student["department"])


def search_student(name):
    for student in students:
        if student["name"].lower() == name.lower()
            print("Student found:")
            print(student)
            return
    print("Student not found.")


while True:
    print("\n1. Add Student")
    print("2. Show Students")
    print("3. Search Student")
    print("4. Exit")

    choice = input("Choose option: ")

    if choice == "1":
        name = input("Enter name: ")
        age = int(input("Enter age: "))
        department = input("Enter department: ")

        add_student(name, age, department)

    elif choice == "2":
        show_students()

    elif choice == "3":
        name = input("Enter student name: ")
        search_student(name)

    elif choice == "4":
        print("Program closed.")
        break

    else:
        print("Invalid choice!")
        print("Invalid choice!")









