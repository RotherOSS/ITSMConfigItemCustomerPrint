// --
// OTOBO is a web-based ticketing system for service organisations.
// --
// Copyright (C) 2001-2020 OTRS AG, https://otrs.com/
// Copyright (C) 2019-2026 Rother OSS GmbH, https://otobo.io/
// --
// This program is free software: you can redistribute it and/or modify it under
// the terms of the GNU General Public License as published by the Free Software
// Foundation, either version 3 of the License, or (at your option) any later version.
// This program is distributed in the hope that it will be useful, but WITHOUT
// ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS
// FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details.
// You should have received a copy of the GNU General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
// --

"use strict";

var Core = Core || {};
var ITSM = ITSM || {};
ITSM.Customer = ITSM.Customer || {};
ITSM.Customer.ConfigItem = ITSM.Customer.ConfigItem || {};

/**
 * @namespace Core.Customer.ConfigItem.Print
 * @memberof Core.Customer.ConfigItem
 * @author
 * @description
 *      This namespace contains the special module functions for TicketZoom.
 */
ITSM.Customer.ConfigItem.Print = (function (TargetNS) {

    TargetNS.Init = function () {

        $('a.AsPopup').on('click', function () {
            var Matches,
                PopupType = 'ConfigItemAction';

            Matches = $(this).attr('class').match(/PopupType_(\w+)/);
            if (Matches) {
                PopupType = Matches[1];
            }

            Core.UI.Popup.OpenPopup($(this).attr('href'), PopupType);
            return false;
        });

    };

    Core.Init.RegisterNamespace(TargetNS, 'APP_MODULE');

    return TargetNS;
}(ITSM.Customer.ConfigItem.Print || {}));
