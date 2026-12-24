# Rishabh — Python Lesson 1-3 (22-23 Dec 2026)
# Ye file mere pehle Python programs ka saboot hai.
# This file is proof of my first Python programs.
# Rule: shabd par " " lagega, number par nahi.
# Rule: words need " ", numbers do not.

# ---------- LESSON 1: print aur dabba (variable) ----------
# print = screen par dikhao / show on the screen
# variable = ek dabba, = matlab dabbe mein daal do
# variable = a box, = means put it inside the box

naam = "Rishabh"
umar = 17
print("Namaste, main", naam, "hoon")
print("Meri umar", umar, "hai")
print(450 + 275)  # number + number = hisaab / maths

# ---------- LESSON 2: input ----------
# input = computer poochhta hai, jawab dabbe mein rakhta hai
# input = the computer asks, and keeps the answer in a box
# print = computer bolta hai / the computer speaks

sheher = input("tum kahan rehte ho? ")
print("tum", sheher, "mein rehte ho")

# Meri galti / My mistake:
# print ke saath = nahi lagta. = sirf dabbe ke liye hai.
# No = with print. = is only for putting something in a box.

# ---------- LESSON 3: input hamesha shabd deta hai ----------
# input always gives text (str), even if we type a number.
# int() machine shabd ko asli number mein badalti hai.
# The int() machine changes text into a real number.

umar_text = input("tumhari umar kya hai? ")
print(type(umar_text))        # <class 'str'> — shabd / text
umar_number = int(umar_text)
print(type(umar_number))      # <class 'int'> — number
print("Agli saal tum", umar_number + 1, "ke ho jaoge")

# Yaad rakho / Remember:
# 17 + 1 = 18        number + number = hisaab
# "17" + "1" = "171" shabd + shabd = chipkana (concatenate)
# print(17) aur print("17") dikhte ek jaise hain,
# lekin andar kism alag hai — type() se check karo.
# They look the same on screen, but their kind is different.
