# Rishabh — Python Lesson 4 (25 Dec 2026)
# if / else — computer ka faisla / the computer makes a decision
# Ye file Lesson 4 ka saboot hai, meri khud ki practice ke saath.
# This file is proof of Lesson 4, with my own practice in it.

# ---------- MERI KHUD KI PRACTICE / MY OWN PRACTICE ----------
# Meri galti: print("mai" naam "hu" umar "hai") -> ERROR
# My mistake: cheezon ke beech comma nahi lagaya tha.
# I had not put commas between the things.
# Rule: print ke andar jitni cheezein, unke beech comma.
# Rule: inside print, put a comma between every two things.

naam = "rishabh"
umar = 17
print("mai", naam, "hu", umar, "hai")

# ---------- LESSON 4: if / else ----------
# if = agar / if          else = warna / otherwise
# >= matlab bada ya barabar / greater than or equal to
# Criteria sahi -> if wali print chalegi.
# Criteria galat -> else wali print chalegi.
# Do jawab taiyaar, ek baar mein ek hi aata hai.
# Two answers are ready, only one comes at a time.

umar = int(input("tumhari umar kya hai? "))
if umar >= 18:
    print("tum vote de sakte ho")
else:
    print("tum abhi vote nahi de sakte")
print("dhanyavaad")

# ---------- GAP (INDENTATION) — MERA SAWAAL ----------
# Gap wali line criteria ke saath bandhi hai —
# sirf criteria sahi hone par chalegi.
# The line with a gap is tied to the criteria —
# it runs only when the criteria is true.
#
# Bina gap wali line criteria se azaad hai — hamesha chalegi.
# Upar "dhanyavaad" wali line aisi hi hai.
# A line without a gap is free — it always runs.
# The "dhanyavaad" line above is like that.
#
# if ke neeche koi gap wali line hi nahi,
# toh IndentationError aayega.
# If there is no gap line under if, IndentationError comes.
#
# Gap kitna hai, isse farak nahi padta — 1, 2, 4, 8 sab chalega.
# Bas gap 0 nahi hona chahiye. Maine khud try karke dekha (26 Dec).
# How big the gap is does not matter — 1, 2, 4, 8 all work.
# It just must not be 0. I tried it myself (26 Dec).
# Log aam taur par 4 space dete hain taaki padhne mein saaf lage.
# People usually give 4 spaces so it is easy to read.
#
# Ek group ki saari lineon ka gap ek jitna hona chahiye.
# All lines of one group must have the same gap.
# if aur else do alag group hain, unke gap alag ho sakte hain.
# if and else are two different groups, their gaps may differ.
#
# Gap ka size level batata hai:
# The size of the gap tells the level:
#   zyada gap = group ke andar ek aur group (gehra kamra)
#   more gap = another group inside the group (a deeper room)
#
# =  ek wala -> dabbe mein daalna (order) / put in a box
# == do wala -> barabar hai kya (sawaal) / is it equal?
