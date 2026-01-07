#!/usr/bin/env python3
"""Package python-expert skill into a .skill file (ZIP archive)."""

import os
import zipfile
from pathlib import Path

def package_skill():
    """Create the python-expert.skill file."""
    skill_dir = Path(__file__).parent
    skill_name = "python-expert"
    output_file = skill_dir.parent / f"{skill_name}.skill"

    print(f"Packaging {skill_name} skill...")

    # Create ZIP file
    with zipfile.ZipFile(output_file, 'w', zipfile.ZIP_DEFLATED) as zf:
        # Walk through all files in the skill directory
        for root, dirs, files in os.walk(skill_dir):
            # Skip the package.py script itself
            for file in files:
                if file == 'package.py':
                    continue

                file_path = Path(root) / file
                # Calculate archive name (relative path from parent directory)
                arcname = file_path.relative_to(skill_dir.parent)
                zf.write(file_path, arcname)

                # Get file size
                file_size = file_path.stat().st_size
                print(f"  Added {arcname} ({file_size:,} bytes)")

    # Verify and report
    total_size = output_file.stat().st_size
    print(f"\nPackage created: {output_file.name}")
    print(f"Total size: {total_size:,} bytes ({total_size / 1024:.1f} KB)")

    # List contents
    print("\nPackage contents:")
    with zipfile.ZipFile(output_file, 'r') as zf:
        for info in zf.filelist:
            print(f"  {info.filename} ({info.file_size:,} bytes)")

    return str(output_file)

if __name__ == "__main__":
    try:
        output_path = package_skill()
        print(f"\nSuccess: Skill packaged to {output_path}")
    except Exception as e:
        print(f"Error: {e}")
        exit(1)
