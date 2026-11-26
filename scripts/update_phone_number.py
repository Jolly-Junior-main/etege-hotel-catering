# -*- coding: utf-8 -*-
import os

target_files = [
    r"src\app\layout.tsx",
    r"src\app\contact\page.tsx",
    r"src\components\contact\ContactClient.tsx",
    r"src\components\foodmenu\FoodMenuClient.tsx",
    r"src\components\forms\InquiryModal.tsx",
    r"src\components\forms\RoomBookingModal.tsx",
    r"src\components\home\FeaturedRoomsSection.tsx",
    r"src\components\home\SplitCTASection.tsx",
    r"src\components\layout\FloatingContactButtons.tsx",
    r"src\components\layout\Footer.tsx",
    r"src\components\layout\Navbar.tsx",
    r"src\components\rooms\RoomsClient.tsx",
    r"src\lib\data\initialData.ts",
    r"src\lib\i18n\translations.ts",
]

replacements = [
    ("+251 912 01 17 01", "+251 911 96 67 55"),
    ("+251912011701", "+251911966755"),
    ("251912011701", "251911966755"),
]

updated_count = 0
for fpath in target_files:
    if not os.path.exists(fpath):
        print(f"File not found: {fpath}")
        continue
    with open(fpath, "r", encoding="utf-8") as f:
        content = f.read()
    
    original = content
    for old_val, new_val in replacements:
        content = content.replace(old_val, new_val)
    
    if content != original:
        with open(fpath, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Updated {fpath}")
        updated_count += 1
    else:
        print(f"No changes in {fpath}")

print(f"Total files updated: {updated_count}")
