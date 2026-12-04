(function () {
  window.createPalette = function (api) {
    var el = window.el;
    var commands = window.PORTFOLIO_COMMANDS;
    var previous = null;
    var selected = 0;
    var visible = commands.slice();

    var backdrop = el("div", "palette-back");
    backdrop.hidden = true;
    var dialog = el("div", "palette");
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-label", "Command palette");

    var input = el("input", "palette-input");
    input.setAttribute("aria-label", "Command palette");
    input.setAttribute("aria-controls", "palette-list");
    input.setAttribute("autocomplete", "off");
    input.setAttribute("spellcheck", "false");
    input.placeholder = "Type a command";

    var list = el("ul", "palette-list");
    list.id = "palette-list";
    list.setAttribute("role", "listbox");

    dialog.appendChild(input);
    dialog.appendChild(list);
    backdrop.appendChild(dialog);
    document.body.appendChild(backdrop);

    function isOpen() {
      return !backdrop.hidden;
    }

    function paint() {
      list.textContent = "";
      if (!visible.length) {
        list.appendChild(el("li", "palette-empty", "No matching command."));
        return;
      }
      visible.forEach(function (command, index) {
        var item = el("li", "palette-item" + (index === selected ? " is-selected" : ""));
        item.setAttribute("role", "option");
        item.setAttribute("aria-selected", index === selected ? "true" : "false");
        item.id = "palette-opt-" + command.id;
        item.appendChild(el("span", "palette-id", command.id));
        item.appendChild(el("span", "palette-hint", command.hint));
        item.addEventListener("click", function () {
          choose(command.id);
        });
        list.appendChild(item);
      });
      if (visible[selected]) input.setAttribute("aria-activedescendant", "palette-opt-" + visible[selected].id);
    }

    function filter() {
      var query = input.value.trim().toLowerCase();
      visible = commands.filter(function (command) {
        return !query || command.id.indexOf(query) !== -1 || command.hint.toLowerCase().indexOf(query) !== -1;
      });
      selected = 0;
      paint();
    }

    function choose(id) {
      close();
      api.run(id);
    }

    function open() {
      previous = document.activeElement;
      input.value = "";
      filter();
      backdrop.hidden = false;
      input.focus();
    }

    function close() {
      backdrop.hidden = true;
      if (previous && previous.focus) previous.focus();
    }

    input.addEventListener("input", filter);
    input.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        if (!visible.length) return;
        selected = (selected + 1) % visible.length;
        paint();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        if (!visible.length) return;
        selected = (selected - 1 + visible.length) % visible.length;
        paint();
      } else if (event.key === "Enter") {
        event.preventDefault();
        if (visible[selected]) choose(visible[selected].id);
      } else if (event.key === "Escape") {
        event.preventDefault();
        close();
      }
    });

    backdrop.addEventListener("click", function (event) {
      if (event.target === backdrop) close();
    });

    return {
      open: open,
      close: close,
      isOpen: isOpen,
      destroy: function () {
        backdrop.remove();
      }
    };
  };
})();
