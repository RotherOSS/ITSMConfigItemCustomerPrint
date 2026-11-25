.. toctree::
    :maxdepth: 2
    :caption: Contents

Sacrifice to Sphinx
===================

Description
===========
This package extends the OTOBO Customer Interface with additional Configuration Item (CI) management and reporting capabilities.

It provides the following features:

- **Print Configuration Item details:** Allows customer users to print Configuration Item information, including the links and backlinks they are authorized to access.
- **Export Configuration Item search results:** Allows customer users to export Configuration Item search results to Excel or CSV files, or print them directly (including saving them as PDF).

System requirements
===================

Framework
---------
OTOBO 11.1.x

Packages
--------
\-

Third-party software
--------------------
\-

Usage
=====
**Printing a Configuration Item**

To print a Configuration Item, click the three-dot menu next to the **Version** field and select the **Print** option.

.. figure:: images/icon.png
   :scale: 20%
   :align: center
   :alt: Click the three-dot menu next to the Version field

.. figure:: images/print.png
   :scale: 20%
   :align: center
   :alt: Select the printing option by clicking the three-dot menu next to the Version field

**Exporting Configuration Item Search Results**

After performing a Configuration Item search, use the export options to choose your preferred format:

- **Excel** – to download the search results as an Excel file.
- **CSV** – to download the search results as a CSV file.
- **Print / PDF** – to print the search results or save them as a PDF document.

.. figure:: images/output.png
   :scale: 20%
   :align: center
   :alt: Select the output option


Setup
-----
**ITSMConfigItem::Frontend::CustomerITSMConfigItemSearch###OutputSelection**:

Enables the selection of output formats for Configuration Item search results in the Customer Interface.

**ITSMConfigItem::Frontend::CustomerITSMConfigItemSearch###SearchCSVData**:

Defines the standard Configuration Item attributes included when exporting search results to CSV.

**ITSMConfigItem::Frontend::CustomerITSMConfigItemSearch###SearchCSVDynamicField**:

Defines the dynamic fields included when exporting Configuration Item search results to CSV.

Configuration Reference
-----------------------
Frontend::Customer::ITSMConfigItem::FurtherActions
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

ITSMConfigItem::CustomerFrontend::FurtherActions###100-Print
""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""
Shows a link in more actions menu to print a configuration item from its customer zoom interface

Frontend::Customer::ITSMConfigItem::OutputSelection
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

ITSMConfigItem::Frontend::CustomerITSMConfigItemSearch###OutputSelection
""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""
Enables output selection of the search result for the customer interface.

Frontend::Customer::ITSMConfigItem::Permission
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

ITSMConfigItem::Frontend::CustomerITSMConfigItemPrint###Permission
""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""
Required permissions to use the print ITSM configuration item screen in the customer interface.

Frontend::Customer::ModuleRegistration
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

CustomerFrontend::Module###CustomerITSMConfigItemPrint
""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""
Frontend module registration for the customer interface.

Frontend::Module###CustomerITSMConfigItemPrint
""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""
Frontend module registration for the customer interface.

Frontend::Customer::ModuleRegistration::Loader
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Loader::Module::CustomerITSMConfigItemZoom###400-Print
""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""
Loader module registration for the customer interface.

Frontend::Customer::View::ITSMConfigItemSearch
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

ITSMConfigItem::Frontend::CustomerITSMConfigItemSearch###SearchCSVData
""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""
Data used to export the search result in CSV format for the customer interface.

ITSMConfigItem::Frontend::CustomerITSMConfigItemSearch###SearchCSVDynamicField
""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""
Dynamic Fields used to export the search result in CSV format for the customer interface.

About
=======

Contact
-------
| Rother OSS GmbH
| Email: hello@otobo.io
| Web: https://otobo.io

Version
-------
Author: |doc-vendor| / Version: |doc-version| / Date of release: |doc-datestamp|
