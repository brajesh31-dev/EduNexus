#include <charconv>
#include <iostream>
#include <map>
#include <optional>
#include <string>
#include <utility>

struct Student {
    std::string name;
    int age;
};

static std::optional<std::string> prompt(const char* label) {
    std::cout << label << std::flush;
    std::string value;
    if (!std::getline(std::cin, value)) return std::nullopt;
    const auto start = value.find_first_not_of(" \t\r");
    if (start == std::string::npos) return std::string{};
    return value.substr(start, value.find_last_not_of(" \t\r") - start + 1);
}

static std::optional<int> number(const char* label, int minimum, int maximum) {
    while (const auto input = prompt(label)) {
        int value = 0;
        const auto end = input->data() + input->size();
        const auto result = std::from_chars(input->data(), end, value);
        if (result.ec == std::errc{} && result.ptr == end && value >= minimum && value <= maximum)
            return value;
        std::cout << "Enter a whole number from " << minimum << " to " << maximum << ".\n";
    }
    return std::nullopt;
}

static void display(int roll, const Student& student) {
    std::cout << roll << " | " << student.name << " | " << student.age << '\n';
}

int main(int argc, char** argv) {
    std::map<int, Student> students;
    if (argc == 2 && std::string(argv[1]) == "--demo") {
        students = {{101, {"Alex Example", 19}}, {102, {"Sam Sample", 21}}};
    } else if (argc != 1) {
        std::cerr << "Usage: edunexus [--demo]\n";
        return 2;
    }
    std::cout << "EduNexus Student Management System\n";
    while (true) {
        std::cout << "\n1 Add | 2 List | 3 Search | 4 Update | 5 Delete | 6 Exit\n";
        const auto choice = number("Choose: ", 1, 6);
        if (!choice || *choice == 6) break;

        if (*choice == 2) {
            if (students.empty()) std::cout << "No students.\n";
            for (const auto& [roll, student] : students) display(roll, student);
            continue;
        }
        const auto roll = number("Roll number: ", 1, 999999999);
        if (!roll) break;
        const auto existing = students.find(*roll);
        if (*choice == 1 && existing != students.end()) {
            std::cout << "Roll number already exists.\n";
            continue;
        }
        if (*choice != 1 && existing == students.end()) {
            std::cout << "Student not found.\n";
            continue;
        }
        if (*choice == 3) {
            display(*roll, existing->second);
            continue;
        }
        if (*choice == 5) {
            const auto confirmation = prompt("Type yes to delete: ");
            if (!confirmation) break;
            if (*confirmation == "yes") {
                students.erase(existing);
                std::cout << "Student deleted.\n";
            }
            continue;
        }

        int newRoll = *roll;
        if (*choice == 4) {
            const auto replacement = number("New roll number (0 to keep): ", 0, 999999999);
            if (!replacement) break;
            if (*replacement != 0) newRoll = *replacement;
            if (newRoll != *roll && students.count(newRoll)) {
                std::cout << "Roll number already exists.\n";
                continue;
            }
        }
        const auto name = prompt(*choice == 4 ? "Name (blank to keep): " : "Name: ");
        if (!name) break;
        if ((*choice == 1 && name->empty()) || name->size() > 120) {
            std::cout << "Enter a name from 1 to 120 bytes.\n";
            continue;
        }
        const auto age = number(*choice == 4 ? "Age (0 to keep): " : "Age: ", *choice == 4 ? 0 : 1, 130);
        if (!age) break;
        Student student{
            name->empty() ? existing->second.name : *name,
            *age == 0 ? existing->second.age : *age
        };
        students.insert_or_assign(newRoll, std::move(student));
        if (*choice == 4 && newRoll != *roll) students.erase(existing);
        std::cout << (*choice == 1 ? "Student added.\n" : "Student updated.\n");
    }
    return 0;
}
